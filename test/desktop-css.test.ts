/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("desktop tree toggle CSS", () => {
  it("stays clickable inside a native pointer-events:none row", () => {
    const css = readFileSync(new URL("../src/desktop.css", import.meta.url), "utf8");
    const toggleRule = css.match(/\.cxh-tree-toggle\s*\{([\s\S]*?)\}/u)?.[1];

    expect(toggleRule).toContain("all: unset;");
    expect(toggleRule).toContain("pointer-events: auto;");
  });

  it("uses sidebar-thread-tree-lite data-cx markers exclusively", () => {
    const css = readFileSync(new URL("../src/desktop.css", import.meta.url), "utf8");
    const markers = css.match(/data-cx-[a-z0-9-]+/gu) ?? [];

    expect(markers.length).toBeGreaterThan(0);
    for (const marker of markers) {
      expect(marker.startsWith("data-cx-sidebar-thread-tree-lite-")).toBe(true);
    }
  });
});
