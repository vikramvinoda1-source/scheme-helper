// Removes what an earlier start of the portable .exe may have left in the temporary folder.
import { readdir, rmdir, unlink } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * The .exe unpacks itself into a folder such as "nsqBAA3.tmp" and deletes it when the app ends. If somebody closes the
 * app in its first moment, Windows is sometimes still reading the program, and that one file (about 240 MB) stays.
 * We touch only a folder that holds nothing except our own program. The folder of a running copy holds more files.
 */
export async function removeLeftovers(temporaryFolder, ourProgram) {
  for (const name of await readdir(temporaryFolder)) {
    if (!/^ns\w+\.tmp$/.test(name)) continue
    const outer = join(temporaryFolder, name)
    const inner = join(outer, 'app')
    try {
      if ((await readdir(outer)).join() !== 'app' || (await readdir(inner)).join() !== ourProgram) continue
      await unlink(join(inner, ourProgram))
      await rmdir(inner) // rmdir removes only empty folders
      await rmdir(outer)
    } catch { /* another program is using it: the next start tries again */ }
  }
}
