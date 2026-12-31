#!/usr/bin/env node
// Run with Playwright, like test-review-decks.js. Use a private browser profile and
// serve only the checkout. The probe belongs to the test copy of app.js, never the site.
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { checkQuestion, words } = require("./check-questions.js");
// --history limits the catalogue audit to History. The normal CI run includes Science.
const historyOnly = process.argv.includes("--history");
const root = path.resolve(__dirname, "..");
const host = "http://127.0.0.1:39841";
const probe = `
  window.datesTest = { S, ACHIEVEMENTS, CARDS, CARD_BY_ID, worldDateRows, worldDateQuestion, worldDateDetails, historyDateText, WORLD_DATE_RX, cardById,
    buildSession, entryPiles, entryCardIds, gameCardIdSet, reviewQueue, deckDoneToday, ensureCardExtra,
    grade, route, atCriterion, resetEntryProgress, applyEra, worldDateKey, updateWorldDateQueue, NODE_BY_ID,
    worldDateSource, worldDateChoices, CARD_TO_NODE, rootCollectionOf, sectionOf, cardLeaves, dueForecast };
`;

(async () => {
  const browser = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", e => { errors.push(e.message); console.error(e.message); });
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== host) return route.abort();
      const f = path.join(root, decodeURIComponent(url.pathname === "/" ? "index.html" : url.pathname));
      if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return route.fulfill({ status: 404 });
      if (url.pathname === "/app.js") return route.fulfill({ contentType: "text/javascript",
        body: fs.readFileSync(f, "utf8").replace(/\}\)\(\);\s*$/, probe + "})();") });
      return route.fulfill({ path: f });
    });
    await page.addInitScript(() => {
      localStorage.setItem("folio_tour_v1", "1");
      if (!localStorage.getItem("folio_v1")) localStorage.setItem("folio_v1", JSON.stringify({
        active: ["col-8", "wh-neolithic", "bio", "geo-world"], settings: { sfx: false, animations: false, era: "ce", tts: false },
        deckOpts: { "wh-neolithic": { order: "ordered", answerMode: "write", newPerDay: 1 } },
      }));
    });
    await page.goto(host + "/#home");
    await page.waitForFunction(() => window.datesTest);
    // A profile from before the switch can already have a due date card.
    // It should disappear until the reader opts in, without losing its history.
    const savedDate = await page.evaluate(() => {
      const { S, worldDateRows, CARD_BY_ID } = datesTest;
      const first = worldDateRows(CARD_BY_ID["wh-124"])[0].id;
      const learned = { status: "review", reps: 3, crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
      S.cards["wh-124"] = { ...learned, due: Date.now() + 7 * 86400000 };
      S.cards[first] = { ...learned, due: Date.now() - 86400000 };
      return first;
    });
    const hold = async id => {
      await page.locator('[data-review="' + id + '"]').first().dispatchEvent("contextmenu");
      await page.waitForSelector(".deck-menu");
    };
    const datesSwitch = page.getByRole("switch", { name: "Data questions" });
    const availability = () => page.evaluate(first => {
      const { S, cardById, entryCardIds, reviewQueue, dueForecast } = datesTest;
      return [!!cardById(first), entryCardIds("col-8").includes(first), reviewQueue().due.includes(first),
        dueForecast(S, 1).buckets[0], S.cards[first].crit.length];
    }, savedDate);
    const off = [false, false, false, 0, 3], on = [true, true, true, 1, 3];
    assert.deepEqual(await availability(), off);
    await hold("geo-world");
    assert.equal(await datesSwitch.count(), 0);
    await page.keyboard.press("Escape");
    await hold("bio");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "false");
    await page.keyboard.press("Escape");
    await hold("col-8");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "false");
    const count = page.locator(".deck-menu .dm-studied");
    assert.match(await count.textContent(), /^1\//);
    assert.match(await page.locator('[data-act="resetprog"] small').textContent(), /2 cards.*including data questions/);
    if (process.env.DATE_MENU) await page.locator(".dm-box").screenshot({ path: process.env.DATE_MENU });
    await datesSwitch.press("Space");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "true");
    assert.match(await count.textContent(), /^2\//);
    assert.deepEqual(await availability(), on);
    await page.keyboard.press("Escape");
    await page.reload();
    await page.waitForFunction(() => window.datesTest);
    assert.deepEqual(await availability(), on);
    await hold("wh-neolithic");
    const dateRow = page.locator('.dm-switch[data-act="dataQuestions"]');
    assert.match(await dateRow.locator(".dm-inherit").textContent(), /World History/);
    await dateRow.dispatchEvent("click");
    assert.deepEqual(await availability(), off);
    await page.keyboard.press("Escape");
    await hold("wh-neolithic");
    await page.locator('.deck-menu [data-act="follow"]').dispatchEvent("click");
    assert.deepEqual(await availability(), on);
    await page.evaluate(() => {
      const { S } = datesTest;
      S.cards = {};
      S.active = ["wh-neolithic"];
      S.deckOpts["wh-neolithic"] = { order: "ordered", answerMode: "write", newPerDay: 1 };
    });
    console.log("Passed opt-in, inheritance, overrides, follow, reload, review and forecast.");
    const audit = await page.evaluate(async historyOnly => {
      const { CARDS, worldDateRows, worldDateQuestion, worldDateKey, ensureCardExtra } = datesTest;
      // Exercise the uncached path even if the collection has already warmed.
      const cold = { ...datesTest.CARD_BY_ID["ru-391"], abstract: "" };
      const prompt = worldDateQuestion(cold, worldDateRows(cold)[0]);
      if (!/Finnish War/.test(prompt) || !/Kymmene/.test(prompt) || /1808|date-detail| [–—-] /.test(prompt)) throw Error(prompt);
      for (const [id, clues] of [["ru-576", ["Russian calendar", "Western calendar"]],
                                 ["rm-926", ["Julius Caesar", "Augustus", "Constantine"]]]) {
        const card = { ...datesTest.CARD_BY_ID[id], abstract: "" };
        worldDateRows(card).forEach((row, i) => {
          const q = worldDateQuestion(card, row);
          if (!q.includes(clues[i]) || !q.includes(card.answer) || q.includes(row.answer)) throw Error(q);
        });
      }
      const dated = CARDS.filter(c => worldDateRows(c).length);
      if (!await ensureCardExtra(dated.map(c => c.id))) throw Error("Missing card backgrounds");
      const boilerplate = /chronological account|in chronological order|a chronology of|year-by-year account|day-by-day account|arranged by date|on the timeline for|would (?:be headed|carry the title)|which date (?:completes|belongs)/i;
      // A caption is not a predicate, and a relative clause cannot stand alone.
      const fragment = /^(?:Which|Whose|Who|Whom)\b|\b(?:was|were) as (?:an? |pharaohs?\b|painter\b|potter\b)/;
      const ids = new Set(), faults = [], detailFaults = [], empty = [], questions = [], counts = {};
      const panel = document.createElement("div");
      if (!historyOnly) {
        const card = datesTest.CARD_BY_ID["ps-001"];
        const cold = { ...card, abstract: "" };
        for (const row of worldDateRows(cold)) {
          if (worldDateQuestion(cold, row) !== worldDateQuestion(card, row)) throw Error(row.id);
        }
        // Exercise the shared generator without the bespoke wording for “As a science”.
        const row = { ...worldDateRows(card)[0], label: "As a discipline" };
        panel.innerHTML = worldDateQuestion(card, row);
        if (/^When psychology\b/.test(panel.textContent) || fragment.test(panel.textContent)) throw Error(panel.textContent);
      }
      // Compare all surviving cells, including undated text and both forms of continuation.
      const dataRows = html => {
        panel.innerHTML = html;
        const lines = [];
        for (const cell of panel.querySelectorAll(".dt-k, .dt-v")) {
          if (cell.classList.contains("dt-k") && cell.textContent) lines.push({ html: "", dates: [] });
          const line = lines.at(-1);
          line.html += cell.outerHTML;
          line.dates.push(...(cell.textContent.match(datesTest.WORLD_DATE_RX) || []));
        }
        return lines;
      };
      for (const card of CARDS) {
        const rows = worldDateRows(card);
        const collection = datesTest.rootCollectionOf(datesTest.CARD_TO_NODE[card.id]);
        const section = datesTest.sectionOf(collection.id);
        if (!["History", "Science"].includes(section) && rows.length) faults.push(card.id);
        if (historyOnly && section === "Science") continue;
        if (rows.length) counts[collection.title] = (counts[collection.title] || 0) + rows.length;
        if (card.id.startsWith("wh-") && !rows.length) empty.push(card.id);
        if (rows.length > 4) faults.push(card.id);
        const prompts = new Set();
        const lines = rows.length ? dataRows(card.answerDate) : [];
        for (const row of rows) {
          const q = worldDateQuestion(card, row);
          if (!card.answerDate.includes(row.answer) || !row.answer.match(/\d/) || ids.has(row.id) ||
              datesTest.worldDateSource(row.id) !== card.id ||
              (collection.id !== "col-8" && q.includes("World History deck")) ||
              q.split('class="blank"').length !== 2 || !q.includes('class="date-term"') ||
              q.includes(row.answer) || prompts.has(q)) faults.push([row.id, q, row.answer]);
          panel.innerHTML = q;
          const blank = panel.querySelector(".blank");
          const answer = datesTest.historyDateText(row.answer);
          const days = answer.match(/\b\d{1,2} [A-Z][a-z]+\b/g) || [];
          // The name and missing date belong in the same sentence as the clues.
          const terms = panel.querySelectorAll(".date-term");
          if (panel.querySelector(".date-cue, .date-detail") || !blank || panel.textContent.includes(answer) ||
              terms.length !== 1 || !terms[0].textContent.trim() || / [–—-] |_____\.$/.test(panel.textContent) ||
              /\b(and|during|whose|the|of|to|on|by) \1\b/i.test(panel.textContent) ||
              days.some(day => new RegExp("\\b" + day + "\\b").test(panel.textContent)) ||
              fragment.test(panel.textContent) || boilerplate.test(panel.textContent)) faults.push([row.id, q]);
          if (blank) blank.textContent = answer;
          if (/[()[\]]/.test(panel.textContent)) faults.push([row.id, panel.textContent]);
          const details = datesTest.worldDateDetails(card.answerDate, row.answer);
          const kept = lines.filter(line => !line.dates.includes(row.answer));
          panel.innerHTML = details;
          const remaining = [...panel.querySelectorAll(".dt-k, .dt-v")].map(cell => cell.outerHTML).join("");
          if (kept.length === lines.length || (!kept.length && details) ||
              remaining !== kept.map(line => line.html).join("") ||
              panel.querySelector(".dt-k:first-child:empty, .dt-v:empty, .dt-k + .dt-k, .dt-k:last-child, .dt-sub:first-child")) {
            detailFaults.push([row.id, row.answer, details]);
          }
          questions.push([row.id, q]);
          prompts.add(q);
          ids.add(row.id);
        }
      }
      if (worldDateKey("c. 10,500 BCE") !== worldDateKey("10500 BC") ||
          worldDateKey("10,501 BC") === worldDateKey("10500 BC")) faults.push("typed dates");
      return { empty, faults, detailFaults, count: ids.size, counts, questions };
    }, historyOnly);
    assert.deepEqual(audit.detailFaults, []);
    console.log("Verified complete answer row removal for", audit.count, "data questions.");
    const questionsFor = id => audit.questions.filter(([key]) => key.startsWith(id + "-date-"))
      .map(([, q]) => q.replace(/<[^>]+>/g, ""));
    for (let i = 1; i <= 100; i++) {
      const id = "me-" + String(i).padStart(3, "0");
      assert.equal(questionsFor(id).length, 1, id);
    }
    assert.match(questionsFor("me-001")[0], /^By _____, Uruk in southern Mesopotamia/);
    assert.match(questionsFor("me-100")[0], /published on _____ combined an archaeological survey/);
    const sparta = questionsFor("gr-231");
    assert.match(sparta[0], /^Sparta, settled in _____, held two-fifths of the Peloponnese/);
    assert.match(sparta[1], /empire during the years _____/);
    assert.match(sparta[2], /lost its freedom to the Achaean League in _____/);
    const jericho = questionsFor("wh-124");
    assert.match(jericho[0], /Natufian camp at Jericho.*_____.*hunter-gatherers.*oasis.*Jordan Valley/);
    assert.match(jericho[1], /stone tower at Jericho.*_____.*internal staircase/);
    assert.match(jericho[2], /first city walls at Jericho/);
    const yangshao = questionsFor("wh-147");
    assert.match(yangshao[0], /Yangshao culture flourished during _____ along the middle Yellow River.*Henan/);
    assert.match(yangshao[1], /Andersson excavated.*Yangshao culture.*_____.*western Henan/);
    const civilWar = questionsFor("wh-812");
    assert.match(civilWar[0], /American Civil War began on _____ when Confederate guns opened fire on Fort Sumter/);
    assert.match(civilWar[1], /Lee surrendered at Appomattox.*_____.*end of the American Civil War/);
    assert.match(civilWar[2], /American Civil War.*13th Amendment on _____, abolishing slavery/);
    const senate = questionsFor("rm-289");
    for (const [i, name] of ["Saturninus", "Catiline", "Julius Caesar"].entries()) {
      assert.ok(senate[i + 1].includes("invoked the senatus consultum ultimum against " + name + " in _____"));
    }
    assert.match(questionsFor("us-971")[0], /break-in.*Watergate scandal.*_____.*bugging equipment/);
    assert.match(questionsFor("ru-897")[2], /likbez.*census of _____.*town dwellers.*rural residents/);
    assert.doesNotMatch(questionsFor("wh-062")[0], /142,000/);
    assert.match(questionsFor("us-638")[2], /(?:aid|school work) ended/i);
    assert.match(questionsFor("us-921")[1], /senators voted 71 to 29 on _____ to end the debate/);
    assert.doesNotMatch(questionsFor("ww2-363")[0], /20 July/);
    assert.match(questionsFor("rm-091")[0], /Roman Republic began in _____.*two consuls/);
    assert.match(questionsFor("wh-499")[2], /monks.*left the island.*_____.*Cuthbert/);
    assert.match(questionsFor("gr-484")[0], /sigma.*Coinage Decree.*_____/);
    assert.match(questionsFor("gr-484")[1], /Aristophanes.*_____.*Birds/);
    assert.match(questionsFor("gr-654")[2], /ran a pottery workshop.*during _____/);
    assert.match(questionsFor("rm-629")[0], /^The general Flavius Aetius, who became patrician in _____, held Gaul/);
    assert.match(questionsFor("gr-780")[2], /^When .* in _____, .*Antioch became the capital/);
    if (!historyOnly) {
      const psychology = questionsFor("ps-001");
      assert.match(psychology[0], /^In the _____, psychology gained recognition as an independent academic discipline,/);
      assert.match(psychology[1], /^In _____, Wilhelm Wundt founded .*institute for experimental psychology in Leipzig,/);
      assert.match(questionsFor("bio-196")[0], /_____.*oxygen.*atmosphere/);
      assert.match(questionsFor("bio-109")[0], /cell culture.*_____.*frog embryo cells/);
      assert.match(questionsFor("bio-109")[1], /cell culture.*_____.*Henrietta Lacks.*HeLa/);
      assert.equal(questionsFor("astro-475").length, 1, "CP 1919 is a pulsar designation");
      assert.match(questionsFor("astro-475")[0], /PSR B1919\+21.*_____.*pulses/);
    }
    assert.match(questionsFor("wh-353")[3], /who died on _____/);
    assert.match(questionsFor("jp-001")[0], /at least _____,/);
    assert.match(questionsFor("us-001")[1], /census of _____/);
    assert.match(questionsFor("wh-879")[3], /retook Fort Douaumont on _____/);
    assert.deepEqual(audit.faults, []);
    assert.deepEqual(audit.empty.sort(), ["wh-079","wh-192","wh-216","wh-229","wh-378","wh-379","wh-461","wh-471","wh-503","wh-608","wh-728"]);
    const issues = [];
    const lengths = audit.questions.map(([id, q]) => {
      checkQuestion(q, id, issues);
      return words(q);
    });
    assert.deepEqual(issues, []);
    console.log("Verified", audit.count, historyOnly ? "History date questions," : "History and Science date questions,", Math.min(...lengths), "to", Math.max(...lengths), "words.", audit.counts);

    // Exercise live scheduling and collection-local choices outside World History too.
    await page.evaluate(() => {
      const { S, CARD_BY_ID, worldDateRows, cardById, entryCardIds, cardLeaves, worldDateChoices,
        updateWorldDateQueue, worldDateSource, rootCollectionOf, CARD_TO_NODE } = datesTest;
      const examples = {
        "eg-001": "c. 3000 BCE", "gr-001": "c. 3100 – 1050 BCE", "rm-343": "July 100 BCE",
        "ww2-001": "7 July 1937", "us-001": "1924", "ru-734": "21 September 1993",
        "cnh-171": "c. 475 (or 453) – 221 BCE", "jp-001": "38,000 years ago",
        "ko-849": "2007", "in-001": "c. 50 million years ago", "ps-182": "1962",
        "bio-196": "c. 2.46 – 2.43 Gya", "astro-099": "c. 3.9 Gya", "pal-636": "c. 233 Mya", "ec-045": "1953"
      };
      for (const [id, answer] of Object.entries(examples)) {
        const rows = worldDateRows(CARD_BY_ID[id]);
        if (rows[0]?.answer !== answer) throw Error(id + " missing " + answer);
        const leaf = cardLeaves(id)[0].id;
        S.deckOpts[leaf] = { dataQuestions: true };
        const visible = () => entryCardIds(leaf).filter(x => x.startsWith(id + "-date-"));
        let parent = id;
        for (const [i, row] of rows.entries()) {
          S.cards[parent] = { crit: ["2025-01-01", "2025-01-02"] };
          if (visible().length !== i || cardById(row.id)) throw Error(row.id + " unlocked too early");
          S.cards[parent].crit.push("2025-01-03");
          const date = cardById(row.id);
          const queue = updateWorldDateQueue([], { type: "card", id: parent }, parent, false);
          if (date?.answer !== datesTest.historyDateText(row.answer) ||
              datesTest.worldDateKey(date.answer) !== datesTest.worldDateKey(row.answer) ||
              visible().length !== i + 1 || queue[0] !== row.id ||
              cardLeaves(row.id)[0].id !== leaf) throw Error(row.id + " not offered after mastery");
          if (!i) {
            const choices = worldDateChoices(date, () => 0.4);
            const root = rootCollectionOf(CARD_TO_NODE[id]);
            if (new Set(choices.map(c => c.answer)).size !== 4 || choices.some(c => /[()[\]]/.test(c.answer)) ||
                choices.some(c => rootCollectionOf(CARD_TO_NODE[worldDateSource(c.id)]) !== root)) {
              throw Error(id + " has missing choices or a choice from another collection");
            }
          }
          parent = row.id;
        }
        delete S.cards[id];
        delete S.deckOpts[leaf];
        for (const r of rows) delete S.cards[r.id];
      }
      for (const id of ["eg-002", "astro-112"]) {
        if (worldDateRows(CARD_BY_ID[id]).length) throw Error(id + " turned measurements into dates");
      }
    });

    const dates = await page.evaluate(() => {
      const { S, worldDateRows, CARD_BY_ID, NODE_BY_ID, route } = datesTest;
      const id = "wh-124", leaf = "wh-neolithic";
      const days = ["2025-01-01", "2025-01-02", "2025-01-03"];
      const prior = (n, due) => ({ status: "review", reps: n, interval: 3, ease: 2.5, first: days[0],
        due: Date.now() + (due ? -1 : 7) * 86400000, last: Date.now() - 3 * 86400000, crit: days.slice(0, n) });
      const scope = { type: "deck", id: leaf };
      S.suspended = Object.fromEntries(NODE_BY_ID[leaf].cardIds.filter(x => x !== id).map(x => [x, true]));
      S.cards[id] = prior(2, true);
      for (const badge of datesTest.ACHIEVEMENTS) S.achievements[badge.id] = 1;
      const dates = worldDateRows(CARD_BY_ID[id]);
      const checks = [
        ["wh-001", "Began", "c. 2.6 Mya"], ["wh-012", "Lived", "c. 3, 2.8 or 2.3 Mya"],
        ["wh-122", "PPNA", "c. 11,700 – 10,500 years ago"], ["wh-353", "Death", "15 March 44 BCE"],
        ["wh-544", "Emerged", "9th – 10th centuries CE"], ["wh-653", "Birth", "4 January 1643"],
        ["wh-879", "Fort Douaumont", "24 October 1916"], ["wh-961", "13 days", "16 – 28 October 1962"],
        ["ps-042", "Army testing", "1917–19"], ["eg-629", "Written", "2nd century BCE – 7th century CE"],
        ["in-882", "Urban share", "1881"], ["in-882", "Urban share", "2011"],
        ["us-074", "War of 1812", "August 1812"], ["us-001", "Census, 2020", "2020"]
      ];
      for (const [cid, label, date] of checks) {
        if (!worldDateRows(CARD_BY_ID[cid]).some(r => r.label === label && r.answer === date)) throw Error(cid + " missing " + date);
      }
      if (worldDateRows(CARD_BY_ID["wh-627"]).length !== 4) throw Error("Five dates should yield four questions");
      Object.assign(datesTest, { prior, dates, scope });
      route("study", { scope });
      return dates;
    });
    assert.deepEqual(dates.map(r => r.answer), ["c. 10,500 BCE", "c. 11,000 – 10,300 years ago", "c. 3000 BCE"]);
    const question = page.locator(".study-card .question");
    const reveal = async () => { await page.click("#reveal-btn"); await page.waitForSelector(".grade.easy"); };
    const grade = async () => { await page.click(".grade.easy"); };
    const info = () => page.locator("#revealInner").evaluate(el =>
      [".answer .val", ".dt", ".abstract", ".src-list"].map(s => el.querySelector(s)?.textContent));
    await question.waitFor();
    assert.equal(await page.evaluate(() => datesTest.cardById(datesTest.dates[0].id)), null);
    await reveal();
    const original = await info();
    assert.equal(original[0], "Jericho");
    assert.ok(original.every(Boolean));
    assert.ok(original[1].includes(dates[0].answer));
    const dataRows = () => page.locator("#revealInner .dt-k").evaluateAll(keys => keys.map(k =>
      [k.textContent, k.nextElementSibling.firstChild.textContent, [...k.nextElementSibling.querySelectorAll("sup.fn")].map(s => s.dataset.fn)]));
    const originalRows = await dataRows();
    const color = selector => page.locator(selector).evaluate(el => getComputedStyle(el).color);
    const answerColor = await color(".answer .val");
    const underlineColor = await question.locator(".blank-graded").evaluate(el => getComputedStyle(el).borderBottomColor);
    assert.notEqual(underlineColor, answerColor);
    await grade();
    await page.waitForSelector(".date-term");
    assert.match(await question.textContent(), /Natufian camp at Jericho/);
    if (process.env.DATE_CAMP) {
      await page.setViewportSize({ width: 375, height: 820 });
      await page.screenshot({ path: process.env.DATE_CAMP });
      await page.setViewportSize({ width: 1100, height: 900 });
    }
    const checkDateTerm = async () => {
      assert.equal(await color(".date-term"), underlineColor);
      const weight = await question.evaluate(el => Number(getComputedStyle(el).fontWeight));
      const termWeight = await question.locator(".date-term").evaluate(el => Number(getComputedStyle(el).fontWeight));
      assert.ok(termWeight >= 700 && termWeight > weight, "The original term should be bolder than its question");
    };
    await checkDateTerm();
    await page.click("#undoGrade");
    await page.waitForSelector(".date-term", { state: "detached" });
    assert.equal(await page.evaluate(() => datesTest.entryPiles("wh-neolithic").nw), 0);
    await reveal();
    await grade();
    await page.fill(".blank-input", "10500 BC");
    await reveal();
    assert.equal(await page.locator(".blank-graded.ch-ok").textContent(), dates[0].answer);
    const firstReveal = await info();
    assert.equal(firstReveal[0], dates[0].answer);
    assert.deepEqual(firstReveal.slice(2), original.slice(2));
    assert.deepEqual(await dataRows(), originalRows.slice(1));
    assert.equal(await page.locator(".date-term").textContent(), "Jericho");
    await checkDateTerm();
    assert.equal(await color(".answer .val"), answerColor);
    if (process.env.DATE_SHOT) await page.screenshot({ path: process.env.DATE_SHOT });
    await grade();
    await page.waitForSelector(".session-summary");
    assert.deepEqual(await page.locator(".sc-metrics b").allTextContents(), ["1", "1"]);
    const result = await page.evaluate(() => {
      const { S, dates, scope, grade, prior, atCriterion, buildSession, cardById, entryPiles, entryCardIds,
        gameCardIdSet, deckDoneToday, reviewQueue, route, updateWorldDateQueue } = datesTest;
      const first = dates[0].id, second = dates[1].id;
      grade(first, "easy");
      const sameDay = S.cards[first].crit.length;
      const done = deckDoneToday(scope.id);
      if (cardById(second)) throw Error("Second date unlocked in one day");
      S.cards[first] = prior(3, false);
      const reserved = updateWorldDateQueue(["wh-125"], scope, first, false);
      if (reserved.length !== 1 || reserved[0] !== second) throw Error("Date did not take the available new slot");
      S.deckOpts[scope.id].newPerDay = 0;
      if (updateWorldDateQueue([], scope, first, false).length || buildSession(scope).queue.length) throw Error("Exceeded daily cap");
      S.deckOpts[scope.id].newPerDay = 1;
      const fresh = buildSession(scope).queue.slice();
      const review = reviewQueue().fresh;
      const counts = entryPiles(scope.id);
      const games = gameCardIdSet().has(second);
      const ids = entryCardIds(scope.id).filter(x => x.includes("-date-"));
      S.cards[first] = prior(2, true);
      S.deckOpts[scope.id].answerMode = "choice";
      S.settings.era = "ad";
      datesTest.applyEra();
      route("study", { scope });
      return { sameDay, done, fresh, review, counts, games, ids, learned: atCriterion("wh-124") };
    });
    assert.equal(result.sameDay, 1);
    assert.equal(result.done.nw, 1);
    assert.equal(result.learned, true);
    assert.deepEqual(result.fresh, [dates[1].id]);
    assert.deepEqual(result.review, result.fresh);
    assert.equal(result.counts.nw, 1);
    assert.equal(result.games, false);
    assert.deepEqual(result.ids, [dates[0].id, dates[1].id]);
    const options = page.locator(".study-choices .opt");
    await options.first().waitFor();
    const choices = await options.allTextContents();
    assert.equal(new Set(choices).size, 4);
    assert.ok(choices.every(s => /\d/.test(s)) && choices.includes("c. 10,500 BC"), choices.join(", "));
    await reveal();
    assert.equal((await info())[0], "c. 10,500 BC");
    assert.ok(!(await info())[1].includes("10,500 BC"));
    await grade();
    await page.waitForFunction(() => document.querySelector(".date-term") && document.querySelector(".question").textContent.includes("stone tower"));
    await page.setViewportSize({ width: 375, height: 820 });
    await reveal();
    assert.equal(await page.locator(".blank-graded").textContent(), dates[1].answer);
    assert.equal((await info())[0], dates[1].answer);
    await checkDateTerm();
    assert.equal(await color(".answer .val"), answerColor);
    const towerRows = await dataRows();
    assert.deepEqual(towerRows, originalRows.filter(([label]) => label !== "Stone tower")
      .map(([label, text, cites]) => [label, text.replace("BCE", "BC"), cites]));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    if (process.env.DATE_PHONE) await page.screenshot({ path: process.env.DATE_PHONE });
    await page.reload();
    await page.waitForSelector(".blank-graded");
    assert.deepEqual(await dataRows(), towerRows);
    assert.equal(await page.locator(".blank-graded").textContent(), dates[1].answer);
    assert.equal((await info())[0], dates[1].answer);
    await page.evaluate(() => {
      const { S, CARD_BY_ID, worldDateRows, grade, cardById, resetEntryProgress } = datesTest;
      const rows = worldDateRows(CARD_BY_ID["wh-124"]);
      const [a,b,c] = rows.map(r => r.id);
      S.cards[b] = { ...S.cards[a] };
      if (!cardById(c)) throw Error("Third date did not unlock");
      grade(a, "again");
      if (cardById(b) || cardById(c)) throw Error("A lapse left dates unlocked");
      resetEntryProgress("wh-neolithic");
      if (S.cards["wh-124"] || S.cards[a] || S.cards[b]) throw Error("Reset left pending schedules");
    });
    // Exercise the mobile reveal in both modes. Keep the two alternative
    // starting years in the Chinese date without printing parentheses.
    for (const [id, mode, expected] of [
      ["gr-231", "write", "c. 950 BCE"], ["cnh-171", "choice", "c. 475 or 453 – 221 BCE"],
      ["rm-091", "write", "509 BCE"], ["wh-147", "write", "c. 5000 – 3000 BCE"],
      ...(historyOnly ? [] : [["ps-001", "write", "late 1800s"]])
    ]) {
      await page.evaluate(({ id, mode }) => {
        const { S, route, NODE_BY_ID, cardLeaves, CARD_BY_ID, worldDateRows } = datesTest;
        const learned = { status: "review", reps: 3, interval: 3, crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
        const leaf = cardLeaves(id)[0].id;
        S.settings.era = "ce";
        datesTest.applyEra();
        S.active = [leaf];
        S.deckOpts[leaf] = { order: "ordered", answerMode: mode, dataQuestions: true, newPerDay: 0 };
        S.suspended = Object.fromEntries(NODE_BY_ID[leaf].cardIds.filter(x => x !== id).map(x => [x, true]));
        S.cards = { [id]: { ...learned, due: Date.now() + 86400000 },
          [worldDateRows(CARD_BY_ID[id])[0].id]: { ...learned, due: Date.now() - 86400000 } };
        route("study", { scope: { type: "deck", id: leaf } });
      }, { id, mode });
      await question.locator(".date-term").waitFor();
      if (id === "wh-147") {
        assert.match(await question.textContent(), /Yangshao culture flourished during .*along the middle Yellow River.*Henan/);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (process.env.DATE_DETAIL) await page.screenshot({ path: process.env.DATE_DETAIL });
      }
      if (mode === "write") {
        await question.locator(".blank-input").fill(id === "gr-231" ? "950 BC" : expected);
        await reveal();
      } else {
        await options.filter({ hasText: expected }).click();
        await page.waitForSelector(".grade.easy");
      }
      assert.equal(await question.locator(".blank-graded").textContent(), expected);
      assert.doesNotMatch(await question.textContent(), /[()[\]]/);
      assert.equal((await info())[0], expected);
      if (id === "rm-091") {
        assert.deepEqual((await dataRows()).map(r => r[0]), ["Conventional end", "Government", "Head officials"]);
        assert.doesNotMatch((await info())[1], /509 BCE|by tradition/);
        if (process.env.DATE_ROME) await page.screenshot({ path: process.env.DATE_ROME });
      } else if (id === "gr-231") {
        assert.match(await question.textContent(), /Sparta, settled in c\. 950 BCE, held/);
        if (process.env.DATE_SPARTA) await page.screenshot({ path: process.env.DATE_SPARTA });
      } else if (id === "ps-001") {
        assert.match(await question.textContent(), /^In the late 1800s, psychology gained recognition as an independent academic discipline,/);
        assert.deepEqual((await dataRows()).map(r => r[0]), ["First institute"]);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (process.env.DATE_PSYCHOLOGY) await page.screenshot({ path: process.env.DATE_PSYCHOLOGY });
      } else if (id === "cnh-171") assert.doesNotMatch((await info())[1], /475/);
      await grade();
      await page.waitForSelector(".session-summary");
    }
    assert.deepEqual(errors, []);
    console.log("Passed study, reveal, independent scheduling, undo, daily limits, choices, reload, lapse, reset and mobile date questions.");
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
