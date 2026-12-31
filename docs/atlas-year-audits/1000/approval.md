# Atlas 1000 implementation scope

The owner responded to the [18 decisions](decisions.md) with “Implement all decisions according to your recommendations”. This accepts the recommendations as a batch, including each hold, the single installation in decisions 6 and 17, and the publication limit in decision 18.

* Use source 4023.0 whole for 990–1009, labelled Kingdom of León on the existing neutral series. Keep the 1199–1201 return and the distinct León and Castile series. No new linking, seat, geometry override, question, name override or UI work.
* Keep all other borders, gaps, landscapes, place and event data, associations and budgets as reviewed. Do not install either broader trial. Regenerate dependencies in order, test, report and release locally.
* Keep the work on the assigned branch. No push, pull request action, upstream posting or CI retry is authorized by this decision.

The evidence-only head was 2716ab1bd. Before the installation the assigned remote advanced to 770a65b2d and main to 95152bef1, which contains that remote head. The clean merge on work produced 654924d1a. All 11,594 original Atlas data hashes matched after integration, before the approved source edit. Original tables and captures retain their original reference point. New comparisons identify the integrated baseline separately.

## Publication

After the completed audit at 75f9645b1 the owner separately requested a pull request. This authorizes publishing the assigned `work` branch and opening a PR against `main`. The historical scope remains unchanged. Merging, posting upstream issues and retrying CI remain outside this request.
