const js = require('@eslint/js')
const globals = require('globals')

module.exports = [
    { ignores: ['playwright-report/', 'test-results/'] },
    js.configs.recommended,
    {
        files: ['*.js', 'tests/**/*.js'],
        languageOptions: { sourceType: 'commonjs', globals: globals.node },
    },
    {
        files: ['tests/e2e/**/*.js'],
        languageOptions: { globals: globals.browser },
    },
    {
        files: ['src/**/*.js'],
        languageOptions: { sourceType: 'script' },
        // index.html loads these files as classic scripts; other files use their top-level declarations.
        rules: { 'no-unused-vars': ['error', { vars: 'local' }] },
    },
    {
        files: ['src/game/rules.js', 'src/game/simulation.js'],
        languageOptions: { globals: { module: 'readonly' } },
    },
    {
        files: ['src/game/simulation.js'],
        languageOptions: {
            globals: {
                require: 'readonly',
                overlaps: 'readonly',
                redeemLife: 'readonly',
                stepTiming: 'readonly',
                stepVerticalMotion: 'readonly',
            },
        },
    },
    {
        files: ['src/browser/**/*.js'],
        languageOptions: { globals: globals.browser },
    },
    {
        files: ['src/browser/app.js'],
        languageOptions: {
            globals: {
                createRun: 'readonly',
                applyInput: 'readonly',
                stepRun: 'readonly',
                createRenderer: 'readonly',
            },
        },
    },
    {
        files: ['src/browser/main.js'],
        languageOptions: { globals: { app: 'readonly' } },
    },
]
