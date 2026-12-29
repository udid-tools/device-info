import { describe, expect, it } from "vitest";
import { DEVICE_MODELS } from "../src/data/device-models.js";
import { OS_BUILD_VERSIONS } from "../src/data/os-builds.js";
import { getDevice, getOsVersion } from "../src/index.js";

describe("catalog integrity", () => {
  it("contains a meaningful historical device catalog", () => {
    const entries = Object.entries(DEVICE_MODELS);
    expect(entries.length).toBeGreaterThan(150);

    for (const [identifier, model] of entries) {
      expect(identifier).toMatch(/^(?:iPhone|iPad)\d+,\d+$/);
      expect(model.trim()).toBe(model);
      expect(model.length).toBeGreaterThan(0);
      expect(getDevice(identifier)).toMatchObject({ identifier, model });
    }
  });

  it("contains the verified iPad mini (A20 Pro) identifiers", () => {
    expect(DEVICE_MODELS).toMatchObject({
      "iPad19,1": "iPad mini (A20 Pro)",
      "iPad19,2": "iPad mini (A20 Pro)",
    });
  });

  it("contains valid and resolvable historical OS builds", () => {
    const entries = Object.entries(OS_BUILD_VERSIONS);
    expect(entries.length).toBeGreaterThan(350);

    for (const [build, catalogVersion] of entries) {
      expect(build).toMatch(/^\d+[A-Z]\d+[a-z]?$/);
      expect(catalogVersion).toMatch(
        /^\d+(?:\.\d+){0,2}(?: (?:beta \d+|(?:release candidate|rc)(?: \d+)?|\([a-z]\)))?$/i
      );

      const resolved = getOsVersion({ productIdentifier: "iPhone1,1", build });
      expect(resolved.known).toBe(true);
      if (resolved.known) expect(resolved.build).toBe(build);
    }
  });

  it("contains the verified recent iOS build mapping", () => {
    expect(OS_BUILD_VERSIONS).toMatchObject({
      "24B91034": "27.2.1",
      "24B8156": "27.2.1",
      "24B156": "27.2.1",
      "23H131": "26.7.3",
      "22H390": "18.7.12",
      "24B5099f": "27.2 beta 3",
      "24B5110a": "27.2 beta 4",
      "23H127": "26.7.2 release candidate",
      "24B115": "27.2 release candidate",
      "22H384": "18.7.11",
      "23H128": "26.7.2",
      "24B119": "27.2",
      "24B120": "27.2",
      "24B8120": "27.2",
      "24B91016": "27.2 release candidate",
      "24B91020": "27.2",
      "24C5037i": "27.3 beta 1",
      "24C5049d": "27.3 beta 2",
      "24C5049f": "27.3 beta 2",
    });
  });

  it.each([
    ["21H472", "iPad7,1", "iPadOS", "17.7.12", "stable", undefined],
    ["22H401", "iPhone11,2", "iOS", "18.7.13", "stable", undefined],
    ["23H226", "iPad8,1", "iPadOS", "26.7.4", "stable", undefined],
    ["23H250", "iPad8,1", "iPadOS", "26.7.5", "stable", undefined],
    ["24C5058a", "iPhone16,1", "iOS", "27.3", "beta", "beta 3"],
    ["24C65", "iPhone16,1", "iOS", "27.3", "release-candidate", "release candidate"],
    ["24C69", "iPhone16,1", "iOS", "27.3", "stable", undefined],
    ["24C101", "iPhone16,1", "iOS", "27.3.1", "stable", undefined],
    ["24D5036h", "iPhone16,1", "iOS", "27.4", "beta", "beta 1"],
    ["24D5036l", "iPhone16,1", "iOS", "27.4", "beta", "beta 1"],
  ] as const)(
    "resolves the version and release channel for build %s",
    (build, productIdentifier, platform, version, releaseChannel, releaseLabel) => {
      expect(getOsVersion({ build, productIdentifier })).toEqual({
        known: true,
        build,
        platform,
        version,
        releaseChannel,
        releaseLabel,
      });
    }
  );
});
