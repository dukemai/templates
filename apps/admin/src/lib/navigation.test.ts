import { describe, expect, it } from "vitest";

import { isCurrentPath } from "./navigation";

describe("isCurrentPath", () => {
  it("matches the overview only at the workspace root", () => {
    expect(isCurrentPath("/", "/")).toBe(true);
    expect(isCurrentPath("/users", "/")).toBe(false);
  });

  it("matches nested resource routes", () => {
    expect(isCurrentPath("/users", "/users")).toBe(true);
    expect(isCurrentPath("/users/new", "/users")).toBe(true);
  });
});
