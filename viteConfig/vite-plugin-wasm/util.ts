import fs from "fs-extra"

export function createBase64UriForWasm(filePath: string) {
  const base64 = fs.readFileSync(filePath, "base64")
  return "data:application/octet-stream;base64," + base64
}
