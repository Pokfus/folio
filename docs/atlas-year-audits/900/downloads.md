# Atlas 900 downloads

[Decision memo](decisions.md) · [Report](../900.md) · [Archive sizes and SHA-256](archives.csv) · [Checksums of every package and external manifest](/workspace/a900/deliver/SHA256SUMS)

These are local workspace files outside Git. Save each archive alongside its external manifest. Each ZIP also includes CONTENTS.sha256. Payloads were checked by reopening every ZIP member and comparing the content against both copies of its manifest. The external SHA256SUMS covers the ZIP files and the manifests themselves. This checkpoint includes original measurements and scratch trials only. It has no publication, installed result or 900 performance logs.

| Package | Contents | External manifest |
| --- | --- | --- |
| [before-desktop-map.zip](/workspace/a900/deliver/before-desktop-map.zip) | Original desktop Standard PNGs and JSONs | [SHA-256](/workspace/a900/deliver/before-desktop-map.contents.sha256) |
| [before-desktop-study.zip](/workspace/a900/deliver/before-desktop-study.zip) | Original desktop Full, Personal and card draws | [SHA-256](/workspace/a900/deliver/before-desktop-study.contents.sha256) |
| [before-phone.zip](/workspace/a900/deliver/before-phone.zip) | Original phone views in both themes and all modes | [SHA-256](/workspace/a900/deliver/before-phone.contents.sha256) |
| [runtime.zip](/workspace/a900/deliver/runtime.zip) | Raw actions, failures, study-card screenshots, layer and variant captures | [SHA-256](/workspace/a900/deliver/runtime.contents.sha256) |
| [analysis.zip](/workspace/a900/deliver/analysis.zip) | Full historical and numerical details, named points, directed residuals, scene controls and titles | [SHA-256](/workspace/a900/deliver/analysis.contents.sha256) |
| [protected.zip](/workspace/a900/deliver/protected.zip) | Binary snapshots, input archives and protected manifests | [SHA-256](/workspace/a900/deliver/protected.contents.sha256) |
| [trials.zip](/workspace/a900/deliver/trials.zip) | Builders, trial inputs, fixed-band histories and index outputs, donor maps and repeated witnesses | [SHA-256](/workspace/a900/deliver/trials.contents.sha256) |
| [prior-ci.zip](/workspace/a900/deliver/prior-ci.zip) | Historical controls, assertion comparisons, CI extracts and the earlier 1000 pair table | [SHA-256](/workspace/a900/deliver/prior-ci.contents.sha256) |
| [scripts.zip](/workspace/a900/deliver/scripts.zip) | Replay instructions, scripts, logs, receipts, failed attempts and original plans | [SHA-256](/workspace/a900/deliver/scripts.contents.sha256) |
| [audit.zip](/workspace/a900/deliver/audit.zip) | Pre-installation report, memo and local documentation package excluding the self-referential archive list | [SHA-256](/workspace/a900/deliver/audit.contents.sha256) |

A ZIP path starting with folio/ is relative to /workspace. Other paths are relative to /workspace/a900. Keep the two roots separate. When extracting multiple ZIPs in the same folder, use the package-specific external manifests. Their internal manifests share a filename. Run `sha256sum --check SHA256SUMS` in the delivery directory to check the packages. See [REPLAY.md](/workspace/a900/REPLAY.md) and [the work log](worklog.md) for reconstruction. The original land assets are preserved outside Git in [the saved data directory](/workspace/a900/original/data) and recoverable from the pinned tree. The protected package contains their individual checksums. No browser profile or authenticated session is required.

## Quick review

[Trial boundary map](/workspace/a900/out/donor-map.svg) · [All original frame IDs](frames.csv) · [Failures](failures.csv) · [Pointer tests](pointer.csv) · [Variant changes](variant-delta.csv) · [Verified runtime PNGs](runtime-checks.csv) · [Historical exceptions](prior-exceptions.csv) · [CI comparison](ci-comparison.csv)

| Sample | Original | Isolated trial |
| --- | --- | --- |
| Asturias on desktop | [Full](/workspace/a900/out/original-d-Asturias-full.png) | [Asturias alone](/workspace/a900/out/reduced-d-Asturias-full.png) |
| Asturias on phone | [Standard](/workspace/a900/out/original-p-Asturias-map.png) | [Asturias alone](/workspace/a900/out/reduced-p-Asturias-map.png) |
| Upper Burgundy on desktop | [Standard](/workspace/a900/out/original-d-Burgundy-map.png) | [Combined case](/workspace/a900/out/package-d-Burgundy-map.png) |
| Upper Burgundy on phone | [Full](/workspace/a900/out/original-p-Burgundy-full.png) | [Combined case](/workspace/a900/out/package-p-Burgundy-full.png) |

[Desktop Europe](/workspace/a900/frames/d-day-Europe-full-900.png) · [Phone Europe at night](/workspace/a900/frames/p-night-Europe-full-900.png) · [Old Dongola](/workspace/a900/frames/p-day-Nubia-full-900.png) · [The Tang study card](/workspace/a900/out/open-study-false.png)
