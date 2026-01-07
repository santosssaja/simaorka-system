import { BackendInterface } from "./interfaces/repositories"
import { DummyBackend } from "./serverless-dummy"
import { SupabaseBackend } from "./serverless"
import { ServerBackend } from "./server"

const BACKEND_TYPE = process.env.NEXT_PUBLIC_BACKEND_TYPE || "serverless-dummy"

let Backend: BackendInterface

switch (BACKEND_TYPE) {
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
