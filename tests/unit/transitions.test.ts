import { assertRobotTransition, assertTaskTransition } from "../../packages/core/transitions";

test("valid robot transition passes", () => {
  expect(() => assertRobotTransition("IDLE", "ASSIGNED")).not.toThrow();
});

test("invalid robot transition throws", () => {
  expect(() => assertRobotTransition("FAILED", "DELIVERING")).toThrow();
});

test("valid task transition passes", () => {
  expect(() => assertTaskTransition("PENDING", "ASSIGNED")).not.toThrow();
});

test("invalid task transition throws", () => {
  expect(() => assertTaskTransition("COMPLETED", "PENDING")).toThrow();
});
