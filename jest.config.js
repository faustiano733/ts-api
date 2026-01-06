import path, {resolve} from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const root = resolve(__dirname)
const rootConfig = {
    rootDir:root,
    displayName:"root-tests",
    testMatch:["<rootDir>/src/**/*test.ts"],
    testEnviroment:"node",
    clearMocks:true,
    preset:"ts-jest",
    moduleNameMapper:{
        "@src/(.*)":"<rootDir>/src/$1",
        "@test/(.*)":"<rootDir>/test/$1"
    }
}
export default rootConfig