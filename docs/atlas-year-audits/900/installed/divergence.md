# Concurrent main changed the premise

This comparison is read-only. The first object is the approved local history from 91ea8e513. The second is main at c68d42b26c6b5e0cdd12bbe0dba005df5e025010, tree 340f293b6a13a48cac5b0a1be13238ad9d8ec17a, Folio 1.2490. The 2 January fetch found 442 new commits on main since fccc19deb. The assigned remote work remained at c502647a2. At the check there was no open PR from work.

[The timeline expansion](https://github.com/Pokfus/folio/pull/1325) and the later Roman Kingdom rebuild changed the input and the budgets. Main now carries 547 unlinked series. It independently includes **the same unlinked Kingdom of Asturias**, Q231392, with no capital and no linked study cards. [Its seven steps](main-asturias.csv) span 724–909. Main's last step is 878–909. The [approved](../approval.md) local step is 879–909. All 31 common years share the exact four-ring fingerprint `424e3bbf47f743bfe56071b1d2895170236b4d2adf3234813af452c09fbf4d5a`. Restoring the local declaration during a merge would erase 155 years already present on main. The approved negative test at 878 is no longer valid for main.

| December year | Original ordinary states | Local ordinary states | New main ordinary states | Other faces on main |
|---|---:|---:|---:|---|
| 899 | 33 | 34 | 51 | 1 disputed |
| 900 | 31 | 32 | 49 | 0 |
| 901 | 31 | 32 | 49 | 0 |

At 900 main includes the 20 linked and 12 neutral choices in the local build plus 17 other neutral states. Those are the Aghlabids, Bagratid Armenia, Balhae, Bohemia, East Francia, Córdoba, Great Moravia, Gurjara-Pratihara, Idrisids, Kara-Khanids, Nanzhao, Hungary, Rashtrakutas, Samanids, Shirvan, Tulunids and West Francia. Seven retained fingerprints change for the Abbasids, Byzantium, Scandinavian kingdoms, Makuria, Tang, Chola and Bulgaria. The [step comparison](main-steps.csv) gives full identifiers and bounds. These are upstream choices. They have not acquired historical approval through the 900 audit.

The [annual comparison](main-annual.csv) includes ordinary, nested and contested faces. Counts and ring fingerprints match in 999–1001, 1099–1101 and the focal 1200, 1300, 1400, 1600, 1700 and 1800 controls. Outer intervals still differ. The 1500 total rises from 30 to 54 and seven shared shapes change. At 1900 three change with no count difference. A matching count cannot establish geographic identity.

## Point evidence

[Changes at 900](main-control-changes.csv) · [Totals](main-points.csv) · [All losses and replacements](main-losses.csv)

I compared the two histories at the recorded coordinates and again rounded to the Atlas grid, keeping interior and boundary tests separate. The matching core digest is `26629af593f4d3fd7689fcf164df90ae27dd601553add79d88c05dadb591ffb1`. Repeated observations, including multiple dates at one location, are intentional. The groups overlap and should not be added.

* Of 5,970 fixed observations, 1,029 gain an owner. Four lose the Byzantine interior, specifically Krk in all three focal years and Taranto in 899. One 899 point now lies in the Aghlabid–Byzantine dispute. Of 4,435 island observations, 105 lose an interior owner and two change to Croatia.
* Of 91,022 prior observations, 3,081 gain an owner, 169 lose one and 122 change owner or status. These counts match at both precisions. The 291 losses and replacements include 153 observations from the 1000 island set and 130 observations in the 1200 queries. A newly nested state can change the face ID while keeping the parent. Blank interiors warrant separate review.
* The 44,100 annual 1100 controls have 446 gains, nine losses and 62 replacements. All 119 stored León title coordinates retain their ground owners. The [local-only comparison](point-summary.csv) had zero differences in all three earlier control groups.

## Release and merge

Main's [history](main-artifacts.csv) is 16,437,932 bytes with SHA-256 `0085724d1b23bde473fb96a5424a555610d45e9a57a31f86c3221bca1b07893b`. Its packed index is 51,184 bytes. The five twins total 11,120,414 bytes. It passes the 61 history checks, 35 place checks and additive migration check. Its eager gzip size is 5,915,637 bytes or 5,777 KB rounded per the workflow, exceeding its new 5,700 KB ceiling. The 900 branch did not change the workflow. The 1500 and other primitive budgets in the newer perf test differ from the controlled run. No local threshold was raised.

A read-only merge simulation reported 15 conflicts. They include competing declarations, the QID cache, generated histories, both slices, credits, the index, release notes and generated documentation. No conflict markers entered the checkout. The [decision rule](../decisions.md#17-exact-intervals-indirect-effects-and-earlier-audits) calls for a stop when an approved premise changes or an earlier control loses territory. The proposed resolution is to preserve main’s coverage, retain the narrower build as dated evidence, adapt the 878 assertion to the upstream interval, and avoid issuing a duplicate reader release. This would not certify the other new claims. The alternative is to keep the narrow branch separate for review. No push or PR action is included.

## Matched camera comparison

The January browser experiment used [48 declared cameras](main-plan.json) on the same new application checkout with each of three histories. Map and Full run at both desktop and phone sizes in World and Asturias for 899–901 and in six other regional views in 900. On every run the browser received the indicated full history and matching packed index. The first attempt lost the response body from Chromium’s inspector cache before any frame was accepted. A clone of the actual fetch response, hashed in the page while it arrived, verified the three deliveries. All 144 new images passed their state, scale, theme, year, size and digest checks. The [manifest](main-frames.csv) includes the 96 original and approved controls as well as the new 144. The UI suffix means the January renderer, registry, cards and site. This is a sample of normal drawing. It does not simulate a lost WebGL context.

| Comparison | Changed images | Pixels | Label layouts | Mark sets or positions | Centre owners |
|---|---:|---:|---:|---:|---:|
| Original history, earlier vs January UI | 37 | 52,242 | 10 | 10 | 0 |
| Approved history, earlier vs January UI | 37 | 52,076 | 10 | 10 | 0 |
| Original vs approved on January UI | 37 | 1,035,610 | 20 | 0 | 12 |
| Approved vs main history on January UI | 44 | 5,109,674 | 44 | 0 | 12 |

[Per-image comparisons](main-comparison.csv) and [label and mark details](main-frame-details.csv) separate the effects. With either history held constant the site update changes marks in the same ten frames. Keeping the site fixed and substituting the approved history adds Asturias in all 48 without changing a mark. Neither comparison changes the seats, centre stack, selected ID, layer flags or active presence IDs. The main-to-local differences include changes made by other contributors after the approved Atlas build.

## Remote checks

The [retrieved runs](ci-observed.csv) concern other commits only. The [January main jobs](ci-main-jobs.csv) belong to [push run 53224983117](https://github.com/Pokfus/folio/actions/runs/53224983117). The dates are the first and last log records. The connector did not supply the run attempt number in this response. The run failed overall. Job 164840084791 passed all [156 frame lines](ci-main-frames.csv), including India Map with zero of 1,468 frames over 100 ms. Its different history, runner and primitive budgets rule out a direct timing comparison. The [selected failure excerpts](ci-main-failures.csv) include the 5,777 KB eager size, a missing collection square, tint and colour checks. These are filtered, truncated lines, not a count of all errors. The December fccc19deb and remote work checks were cancelled. There is no exact-head push or PR comparison for this unpublished audit.

## Later main check

At 03:09 UTC on 2 January, main was 17e753dfcd44d885097bf151ea9d4b1992f99172, tree 74beeda5b7e62cddca5a8900dabdebaf7bc6707a, version 1.2493. The 18 further commits brought the total to 460 since the integrated December baseline. The history hash still matches c68d42b26. The Atlas differences are place builder and date inputs, card faces, card places, glossary places and places. No renderer or landscape file changed between these two January snapshots. The 144 image controls above apply to the earlier checkout.

I checked the later commit in a detached copy. Places passed 35/35, credits 5/5, and the migration, polity, card, glossary, face, date and place checks matched their inputs. The card index has 5,081 links in 114,841 bytes. The separate glossary **review** audit reported 26 stale entries and one removed entry among 19,688 terms. Eager gzip grew to 5,974,673 bytes, rounding to 5,835 KB against 5,700. See the [tagged commands](suites.csv) beginning with 17e753dfc. These observations did not change the local build.

The 03:33 UTC fetch found 01bafa83ace3157a6377434d94386d3720fe3e2d at main, tree 956556a925c8b0e9d58858721eb4567578ee1471, Folio 1.2497. All 11,595 Atlas data paths and hashes were compared again with the preceding January checkout. The two manifests agree. No file in the Atlas renderer or its builders changed in that interval. The detached place, migration, index, card, glossary link, date and credit checks passed. The review audit counted 31 changes in 19,781 terms, printing 30 stale entries. The eager download measures 6,011,487 bytes or 5,871 KB. Two new question gates fail on that checkout. They flag 5,391 of 24,543 date questions and 1,256 of 41,785 fact questions. No question was edited locally.

[Later push jobs](ci-later-jobs.csv) · [Later frame assertions](ci-later-frames.csv)

For [17e753dfc](https://github.com/Pokfus/folio/actions/runs/53237835930), the frame job 164878269023 passed 153 of 156 rules. It missed Full Atlas at 12/1,786 (0.67%), India Map at 18/1,701 (1.06%, worst pinch 233.3 ms) and India Personal at 13/1,709 (0.76%). The corresponding [local original and installed results](perf-differences.csv) are rows numbered 109, 126 and 129. Full failed locally only on the original. India Map failed on both. India Personal passed at 0.20% and 0.33% respectively. The Full test on this newer main saw 777 marks at the widest view, against 757 locally. These runs differ in runner, app and content. They do not measure an isolated cost of this correction. The job timestamps in the CSV refer to the first and last log records. No attempt number was returned. Blank job results carry no assumption of success.

[Push run 53242404037](https://github.com/Pokfus/folio/actions/runs/53242404037) for 01bafa83a was cancelled with no listed jobs. The earlier 17e753dfc run cannot stand in for it. No remote action was taken.

## Last fetch and decision

At the 03:50 UTC fetch on 2 January, main was **a9ad158ecb86f86d00fc11789dd285d2bf442734**, tree 196c211eba1277ca84a35eee333f6065edad3ca3, Folio 1.2499. The Biology and Philosophy updates brought the total to 483 main commits since fccc19deb. No Atlas file or build input changed since 01bafa83a. I verified the full manifest again on a detached checkout. Places passed 35/35, the additive migration resolved and all dependent Atlas checks passed. The review backlog still shows 31 changes, now among 19,936 terms. Eager gzip is 6,048,942 bytes or 5,907 KB, above the 5,700 KB ceiling. At 03:52 UTC [the new push](https://github.com/Pokfus/folio/actions/runs/53244172949) was pending without listed jobs. The earlier 17e753dfc run had nine failed jobs and one still running. Neither belongs to the local branch.

Remote work remained at c502647a22d1356ee0c51bbcbb1e4840f2f7c9f8, already in both histories. No open review tracked it. The simulated merge against a9ad158ec still had 15 conflicts. The current Atlas digest and the changed controls above remain relevant. No new historical decision has been recorded. I kept the installation separate under the agreed stop rule. My recommendation remains to preserve main’s full 724–909 lifetime, adapt the regression tests to its seven steps and keep the approved local evidence without duplicating the release.
