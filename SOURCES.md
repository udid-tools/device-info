# Catalog sources and evidence policy

The initial catalog was extracted from the open-source UDID Tools website on 2026-08-28 and
normalized into the stable `@udid-tools/device-info` API. The source website's OS build table was
generated from public iOS and iPadOS version-history tables.

## Discovery sources

The weekly discovery job joins two structured device catalogs:

- AppleDB's exact device identifier/name records: <https://api.appledb.dev/device/main.json>
- IPSW.me's firmware-backed device index: <https://api.ipsw.me/v4/devices>

A device becomes a candidate only when both sources publish the exact Product Identifier. AppleDB
supplies the model name, while IPSW.me independently confirms that the identifier has public
firmware metadata. The source names must agree after regional suffixes such as `US`, `U.S.`, or
`Global` and iPad connectivity/capacity variants are normalized to the shared marketing model
name. A disagreement is reported but never becomes a catalog candidate.

It discovers exact iOS and iPadOS build/version pairs from AppleDB's structured firmware API:

- <https://api.appledb.dev/ios/iOS/main.json>
- <https://github.com/littlebyteorg/appledb/blob/main/API.md>

Wikipedia's device and OS version-history pages remain useful human-readable summaries, but their
rendered tables can lag structured firmware catalogs or combine model headings and hardware
strings ambiguously. They are therefore not used for automated catalog discovery:

- <https://en.wikipedia.org/wiki/List_of_iPhone_models>
- <https://en.wikipedia.org/wiki/List_of_iPad_models>
- <https://en.wikipedia.org/wiki/IOS_version_history>
- <https://en.wikipedia.org/wiki/IPadOS_version_history>

These pages and APIs are factual references, not evidence of vendor endorsement. Automated
matches remain candidates until the assigned catalog maintainer verifies the linked records. The
source formats and availability were last checked on 2026-09-16.

## Contribution evidence

Every catalog pull request must provide a public URL that connects:

- an exact Product Identifier to an exact marketing model name; or
- an exact OS build to an exact version and release channel.

Prefer official vendor documentation where it publishes the relevant fact. When an official
source does not publish low-level identifiers, use a reputable public technical source and, when
possible, a second independent confirmation. Do not submit rumors, leaks, private device data, or
unverifiable screenshots.

Copy facts only. Do not copy article prose, images, logos, table styling, or other expressive
content into the package.

## 2026-09-16 catalog update evidence

Accessed on 2026-09-16 for the verified OS-build additions in this repository update:

- `22H373` → `18.7.10 release candidate` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/22x%20-%2018.x/22H373.json>
- `22H374` → `18.7.10` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/22x%20-%2018.x/22H374.json>
- `23G71` → `26.6` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G71.json>
- `23G82` → `26.6.1 release candidate` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G82.json>
- `23G83` → `26.6.1` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G83.json>
- `23G90` → `26.6.2` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G90.json>
- `23G5028e` → `26.6 beta 1` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G5028e.json>
- `23G5043d` → `26.6 beta 2` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G5043d.json>
- `23G5057c` → `26.6 beta 4` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G5057c.json>
- `23G5065a` → `26.6 beta 5` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23G5065a.json>
- `23H24` → `26.7` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23H24.json>
- `24A435` → `27.0 release candidate` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A435.json>
- `24A437` → `27.0` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A437.json>
- `24A5380h` → `27.0 beta 3` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A5380h.json>
- `24A5380l` → `27.0 beta 3` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iPadOS/24x%20-%2027.x/24A5380l.json>
- `24A5390f` → `27.0 beta 4` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A5390f.json>
- `24A5408d` → `27.0 beta 5` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A5408d.json>
- `24A5418b` → `27.0 beta 6` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A5418b.json>
- `24A5424a` → `27.0 beta 7` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A5424a.json>
- `24A5430a` → `27.0 beta 8` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A5430a.json>

Accessed on 2026-09-16 for the verified device additions in this repository update:

- `iPhone19,2` → `iPhone 18 Pro` — AppleDB: <https://api.appledb.dev/device/iPhone19%2C2.json>; IPSW.me: <https://api.ipsw.me/v4/device/iPhone19%2C2?type=ipsw>
- `iPhone19,3` → `iPhone 18 Pro Max` — AppleDB: <https://api.appledb.dev/device/iPhone19%2C3.json>; IPSW.me: <https://api.ipsw.me/v4/device/iPhone19%2C3?type=ipsw>
- `iPhone19,7` → `iPhone 18 Pro Max` — AppleDB: <https://api.appledb.dev/device/iPhone19%2C7.json>; IPSW.me: <https://api.ipsw.me/v4/device/iPhone19%2C7?type=ipsw>

## 2026-09-23 catalog update evidence

Accessed on 2026-09-23 for the verified OS-build additions in this repository update:

- `24A427` → `27.0` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A427.json>
- `24A8428` → `27.0` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24A8428.json>
- `24B5084k` → `27.2 beta 1` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24B5084k.json>
- `24B5089g` → `27.2 beta 2` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24B5089g.json>

## 2026-09-30 catalog update evidence

Accessed on 2026-09-30 for the verified OS-build additions in this repository update:

- `23H30` → `26.7.1` — <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23H30.json>

## 2026-10-08 catalog update evidence

Accessed on 2026-10-08 for the verified OS-build addition in this repository update:

- `24B5099f` → `27.2 beta 3` — AppleDB: <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24B5099f.json>; Apple Developer releases: <https://developer.apple.com/news/releases/?id=10052026a>

## 2026-10-14 catalog update evidence

Accessed on 2026-10-14 for the verified OS-build addition in this repository update:

- `24B5110a` → `27.2 beta 4` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/24B5110a>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24B5110a.json>; Apple Developer releases: <https://developer.apple.com/news/releases/?id=10132026a>

## 2026-10-21 catalog update evidence

Accessed on 2026-10-21 for the verified OS-build additions in this repository update:

- `23H127` → `26.7.2 release candidate` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/23H127>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/23x%20-%2026.x/23H127.json>
- `24B115` → `27.2 release candidate` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/24B115>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/main/osFiles/iOS/24x%20-%2027.x/24B115.json>; Apple Developer release: <https://developer.apple.com/news/releases/?id=10192026a>

## 2026-10-28 catalog update evidence

Accessed on 2026-10-28 for the verified device and OS-build additions in this repository update:

- `iPhone19,4` → `iPhone Duo` — AppleDB: <https://api.appledb.dev/device/iPhone19%2C4.json>; IPSW.me: <https://api.ipsw.me/v4/device/iPhone19%2C4?type=ipsw>

- `22H384` → `18.7.11` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iOS/22x%20-%2018.x/22H384.json>
- `23H128` → `26.7.2` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iOS/23x%20-%2026.x/23H128.json>
- `24B119` → `27.2` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iOS/24x%20-%2027.x/24B119.json>
- `24B120` → `27.2` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iOS/24x%20-%2027.x/24B120.json>
- `24B8120` → `27.2` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iPadOS/24x%20-%2027.x/24B8120.json>
- `24B91016` → `27.2 release candidate` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iOS/24x%20-%2027.x/24B91016.json>
- `24B91020` → `27.2` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/f13234751bb0b03a94d6f44e5e88463ca8cd8537/osFiles/iOS/24x%20-%2027.x/24B91020.json>

## 2026-11-04 catalog update evidence

Accessed on 2026-11-04 for the verified OS-build addition in this repository update:

- `24C5037i` → `27.3 beta 1` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/24C5037i>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/e84c08a25ac738d38fa6966aac2cf8156cf286d9/osFiles/iOS/24x%20-%2027.x/24C5037i.json>; Apple Developer release: <https://developer.apple.com/news/releases/?id=11032026a>

## 2026-11-11 catalog update evidence

Accessed on 2026-11-11 for the verified OS-build additions in this repository update:

- `22H390` → `18.7.12` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/4f64af21343cd8a87bae8ae3ac9c83e035961386/osFiles/iOS/22x%20-%2018.x/22H390.json>; Apple release notes: <https://support.apple.com/121161#a18712>
- `23H131` → `26.7.3` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/4f64af21343cd8a87bae8ae3ac9c83e035961386/osFiles/iOS/23x%20-%2026.x/23H131.json>; Apple release notes: <https://support.apple.com/123075#a2673>
- `24B156` → `27.2.1` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/4f64af21343cd8a87bae8ae3ac9c83e035961386/osFiles/iOS/24x%20-%2027.x/24B156.json>; Apple release notes: <https://support.apple.com/149076#a2721>
- `24B8156` → `27.2.1` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/4f64af21343cd8a87bae8ae3ac9c83e035961386/osFiles/iPadOS/24x%20-%2027.x/24B8156.json>; Apple release notes: <https://support.apple.com/149075#a2721>
- `24B91034` → `27.2.1` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/4f64af21343cd8a87bae8ae3ac9c83e035961386/osFiles/iOS/24x%20-%2027.x/24B91034.json>; Apple release notes: <https://support.apple.com/149076#a2721>
- `24C5037i` → `27.3 beta 1` — AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/4f64af21343cd8a87bae8ae3ac9c83e035961386/osFiles/iOS/24x%20-%2027.x/24C5037i.json>; Apple Developer release: <https://developer.apple.com/news/releases/?id=11032026a>

## 2026-11-18 catalog update evidence

Accessed on 2026-11-18 for the verified device and OS-build additions in this repository update:

- `iPad19,1` → `iPad mini (A20 Pro)` — AppleDB: <https://api.appledb.dev/device/iPad19%2C1.json>; IPSW.me: <https://api.ipsw.me/v4/device/iPad19%2C1?type=ipsw>
- `iPad19,2` → `iPad mini (A20 Pro)` — AppleDB: <https://api.appledb.dev/device/iPad19%2C2.json>; IPSW.me: <https://api.ipsw.me/v4/device/iPad19%2C2?type=ipsw>
- `22H390` → `18.7.12` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/22H390>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/86e1392f83917128ec10f439547af9c19d2108ee/osFiles/iOS/22x%20-%2018.x/22H390.json>
- `23H131` → `26.7.3` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/23H131>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/380c52f46116def7ef734b6472c9b817d4170649/osFiles/iOS/23x%20-%2026.x/23H131.json>
- `24C5049d` → `27.3 beta 2` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/24C5049d>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/908ba0a4caf1058c9fa3b5c27d8db7bc013c2653/osFiles/iOS/24x%20-%2027.x/24C5049d.json>

## 2026-11-25 catalog update evidence

Accessed on 2026-11-25 for the verified OS-build addition in this repository update:

- `24C5049f` → `27.3 beta 2` — AppleDB firmware record: <https://appledb.dev/firmware/iOS/24C5049f>; AppleDB source JSON: <https://raw.githubusercontent.com/littlebyteorg/appledb/37e1891503040c2483d83a0efde02e3c2ab4ab00/osFiles/iOS/24x%20-%2027.x/24C5049f.json>; Apple Developer release (`iOS 27.3 beta 2 v2`): <https://developer.apple.com/news/releases/?id=11192026a>

## 2026-12-29 catalog update evidence

The following Apple Developer releases and AppleDB records were checked on 2026-12-29.

- [iPadOS 17.7.12](https://developer.apple.com/news/releases/release-20261221a/) — [`21H472` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iPadOS/21x%20-%2017.x/21H472.json)
- [iOS 18.7.13](https://developer.apple.com/news/releases/release-20261221c/) — [`22H401` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/22x%20-%2018.x/22H401.json)
- [iPadOS 26.7.4](https://developer.apple.com/news/releases/release-20261214a/) — [`23H226` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iPadOS/23x%20-%2026.x/23H226.json)
- [iPadOS 26.7.5](https://developer.apple.com/news/releases/release-20261221d/) — [`23H250` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iPadOS/23x%20-%2026.x/23H250.json)
- [iOS 27.3 beta 3](https://developer.apple.com/news/releases/release-20261130f/) — [`24C5058a` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/24x%20-%2027.x/24C5058a.json)
- [iOS 27.3 release candidate](https://developer.apple.com/news/releases/release-20261207g/) — [`24C65` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/24x%20-%2027.x/24C65.json)
- [iOS 27.3](https://developer.apple.com/news/releases/release-20261214g/) — [`24C69` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/24x%20-%2027.x/24C69.json)
- [iOS 27.3.1](https://developer.apple.com/news/releases/release-20261221k/) — [`24C101` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/24x%20-%2027.x/24C101.json)
- [iOS 27.4 beta 1](https://developer.apple.com/news/releases/release-20261215f/) — [`24D5036h` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/24x%20-%2027.x/24D5036h.json)
- [iOS 27.4 beta 1 v2](https://developer.apple.com/news/releases/release-20261222f/) — [`24D5036l` on AppleDB](https://raw.githubusercontent.com/littlebyteorg/appledb/a24d2aa47b0b6d2990d9a9ca83c6a85a698a18c8/osFiles/iOS/24x%20-%2027.x/24D5036l.json)

The final iPadOS 26.7.4 release reused the December 7 release candidate build `23H226`, so the
catalog records the stable version. Apple lists `24D5036h` as “27.4 beta” and `24D5036l` as
“27.4 beta 1 v2”. Both use the catalog label `27.4 beta 1` and retain their original build numbers.
