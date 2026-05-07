module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  moduleNameMapper: {
    "^@core/(.*)$": "<rootDir>/packages/core/$1",
    "^@data/(.*)$": "<rootDir>/packages/data-access/$1",
    "^@scheduler/(.*)$": "<rootDir>/packages/scheduler/$1",
    "^@iot/(.*)$": "<rootDir>/packages/iot/$1",
    "^@events/(.*)$": "<rootDir>/packages/events/$1"
  }
};
