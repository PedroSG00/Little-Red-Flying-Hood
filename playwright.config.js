const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
    testDir: './tests/e2e',
    use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 720 },
        trace: 'retain-on-failure',
    },
})
