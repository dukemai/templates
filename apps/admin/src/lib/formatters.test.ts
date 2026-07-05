import { formatCompactNumber, formatCurrency, formatPercent } from "@workspace/ui/lib/formatters";
import { describe, expect, it } from "vitest";

describe("shared number formatters", () => {
  it("formats dashboard values consistently", () => {
    expect(formatCompactNumber(1250)).toBe("1.3K");
    expect(formatCurrency(1250)).toBe("$1,250");
    expect(formatPercent(0.125)).toBe("12.5%");
  });
});
