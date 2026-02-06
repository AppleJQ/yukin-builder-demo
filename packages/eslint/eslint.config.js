import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import vueEslintParser from 'vue-eslint-parser'
import tsParser from '@typescript-eslint/parser'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'

export default [
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                defineProps: 'readonly',
                defineEmits: 'readonly',
            }
        }
    },
    {
        files: ['**/*.{ts,tsx,vue}'],
        ignores: [],
        rules: {
            ...js.configs.recommended.rules,
            ...pluginVue.configs['vue3-recommended'].rules,
            // semi: 'error',
            'prefer-const': 'error',
            'no-console': 'error',
            "vue/valid-define-emits": "error",
            "simple-import-sort/imports": "error",
            "simple-import-sort/exports": "error",
        },
        languageOptions: {
            parser: vueEslintParser,
            parserOptions: {
                extraFileExtensions: ['.vue'],
                parser: tsParser
            }
        },
        plugins: {
            vue: pluginVue,
            'simple-import-sort': simpleImportSort
        }
    }
]
