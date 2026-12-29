// Removes what an earlier start of the portable .exe may have left in the temporary folder.
import { join } from 'node:path'

const FIVE_MINUTES = 5 * 60 * 1000

/**
 * The .exe unpacks itself into a folder such as "nsqBAA3.tmp" and deletes it when the app ends. On a busy laptop, or if
 * somebody closes the app in its first moment, Windows is sometimes still using a few files, and up to 320 MB stay.
 * The next start removes them. Three rules protect everything else:
 *  1. Our own program must be in the folder, so folders of other programs are never touched.
 *  2. More files than that may mean that another copy is unpacking just now. So such a folder must be 5 minutes old.
 *  3. Windows refuses to delete a program that is running. So we delete the program first, and stop if that fails.
 */
export async function removeLeftovers(temporaryFolder, ourProgram) {
  // Electron shows our packed file "app.asar" as if it were a folder, and then it cannot be deleted.
  // "original-fs" shows it as the file that it is. The tests run without Electron and use the normal module.
  const { readdir, rm, stat, unlink } = (await import(process.versions.electron ? 'original-fs' : 'node:fs')).promises
  for (const name of await readdir(temporaryFolder)) {
    if (!/^ns\w+\.tmp$/.test(name)) continue
    const outer = join(temporaryFolder, name)
    const inner = join(outer, 'app')
    try {
      const onlyOurProgram = (await readdir(outer)).join() === 'app' && (await readdir(inner)).join() === ourProgram
      const old = Date.now() - (await stat(inner)).mtimeMs > FIVE_MINUTES
      if (!onlyOurProgram && !old) continue
      await unlink(join(inner, ourProgram))
      await rm(outer, { recursive: true, maxRetries: 5, retryDelay: 500 })
    } catch { /* not our folder, or still in use: the next start tries again */ }
  }
}
