import path, {resolve} from "node:path"
import { fileURLToPath } from "node:url"
import roorConfig from "../jest.config.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = resolve(__dirname, '..')

export default {
    ...roorConfig,
    rootDir:root,
    displayName:"end2end-tests",
    setupFilesAfterEnv:["<rootDir>/test/jest-setup.ts"],
    testMatch:["<rootDir>/test/**/*test.ts"],
}