import type { Plugin } from "vite"
import * as wasmHelper from "./wasm-helper"
import { createBase64UriForWasm } from "./util"

export default function wasm(): any {
  return <Plugin>{
    name: "vite-plugin-wasm",
    enforce: "pre",
    configResolved(config) {},
    resolveId(id) {
      if (id === wasmHelper.id) {
        return id
      }
    },
    async load(id, options) {
      if (id === wasmHelper.id) {
        return `export default ${wasmHelper.code}`
      }
      if (!id.toLowerCase().endsWith(".wasm")) {
        return
      }
      return `URL = globalThis.URL\nexport default ${JSON.stringify(await createBase64UriForWasm(id))}`
    }
  }
}
