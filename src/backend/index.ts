import { BackendInterface } from "./interfaces/repositories"
import { DummyBackend } from "./serverless-dummy"
import { SupabaseBackend } from "./serverless"
import { ServerBackend } from "./server"


import { BACKEND_TYPE } from "@/lib/config"

let Backend: BackendInterface

switch (BACKEND_TYPE) {
    case "server":
    case "server":
        Backend = ServerBackend
        break
    case "serverless":
        Backend = SupabaseBackend
        break
    case "serverless-dummy":
    default:
        Backend = DummyBackend
        break
}

export { Backend }
export * from "./interfaces/types"
export * from "./interfaces/repositories"
