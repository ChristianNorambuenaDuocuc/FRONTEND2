
module.exports = {
    testEnvironment: 'jest-fixed-jsdom',

    extensionsToTreatAsEsm: ['.jsx'],

    transform: {
        '^.+\\.[jt]sx?$': 'babel-jest'
    },

    setupFilesAfterEnv: [
        '<rootDir>/src/test/setup.js'
    ],

    collectCoverageFrom: [
        'src/**/*.{js,jsx}'
    ],

    coverageThreshold: {
        global: {
            statements: 50,
            functions: 50,
            lines: 50
        }
    }
}
