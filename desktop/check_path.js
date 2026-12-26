/* Runs before packing. The packing tool cannot open files whose full address is longer than 259 letters. */
const LONGEST = 'node_modules/app-builder-lib/templates/nsis/include/extractAppPackage.nsh'.length + 1
const room = 259 - LONGEST - import.meta.dirname.length
if (process.platform === 'win32' && room < 0) {
  console.error(`This folder's address is ${-room} letters too long for the Windows packing tool:\n${import.meta.dirname}\nCopy the project to a short folder, for example C:\\scheme-helper, and try again there.`)
  process.exit(1)
}
