import tslint from 'typescript-eslint'
import js from "@eslint/js"

export default [
    js.configs.recommended,
    ...tslint.configs.recommended
]