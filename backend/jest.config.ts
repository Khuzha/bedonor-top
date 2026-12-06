import type { Config } from 'jest';

const config: Config = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.ts$': 'ts-jest',
    '^.+\\.js$': ['ts-jest', { useESM: false }],
  },
  transformIgnorePatterns: ['node_modules/(?!(uuid)/)'],
  testEnvironment: 'node',
};

export default config;
