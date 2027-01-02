#!/usr/bin/env node
// Run with Playwright, like test-review-decks.js. Use a private browser profile and
// serve only the checkout. The probe belongs to the test copy of app.js, never the site.
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { checkQuestion, words } = require("./check-questions.js");
// --history limits the date wording audit to History. Coverage checks still span the catalogue.
const historyOnly = process.argv.includes("--history");
const root = path.resolve(__dirname, "..");
const host = "http://127.0.0.1:39841";
const probe = `
  window.datesTest = { S, ACHIEVEMENTS, CARDS, CARD_BY_ID, worldDateRows, worldDateQuestion, dateWritten, ensureClues, dateLineRowCites, derivativeRows, factQuestion, factAsked, factWritten, factAnswer, factText, factKey, reviewKey, factKeyOf, deckAnswerMode, deckDerivativeQuestions,
    holdReleased: () => Date.now() > _holdUntil,
    applyProgress, progressBlob, emptyProgress, buildBack, studyChoices, historyDateText, WORLD_DATE_RX, cardById,
    buildSession, entryPiles, entryCardIds, gameCardIdSet, reviewQueue, deckDoneToday, ensureCardExtra, ensureData,
    grade, route, atCriterion, resetEntryProgress, applyEra, worldDateKey, updateDerivativeQueue, NODE_BY_ID,
    derivativeSource, worldDateChoices, CARD_TO_NODE, rootCollectionOf, sectionOf, cardLeaves, dueForecast };
`;

(async () => {
  const browser = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
    // Loading the entire catalogue and restoring a study page can each
    // take as long as navigation when other browser suites run alongside.
    page.setDefaultTimeout(60000);
    page.setDefaultNavigationTimeout(60000);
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
    await page.waitForFunction(() => !!window.datesTest);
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
    const datesSwitch = page.getByRole("switch", { name: "Derivative questions" });
    const availability = () => page.evaluate(first => {
      const { S, cardById, entryCardIds, reviewQueue, dueForecast } = datesTest;
      return [!!cardById(first), entryCardIds("col-8").includes(first), reviewQueue().due.includes(first),
        dueForecast(S, 1).buckets[0], S.cards[first].crit.length];
    }, savedDate);
    const off = [false, false, false, 0, 3], on = [true, true, true, 1, 3];
    assert.deepEqual(await availability(), off);
    await hold("geo-world");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "false");
    await page.keyboard.press("Escape");
    await hold("bio");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "false");
    await page.keyboard.press("Escape");
    await hold("col-8");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "false");
    const count = page.locator(".deck-menu .dm-studied");
    assert.match(await count.textContent(), /^1\//);
    assert.match(await page.locator('[data-act="resetprog"] small').textContent(), /2 cards.*including derivative questions/);
    if (process.env.DATE_MENU) await page.locator(".dm-box").screenshot({ path: process.env.DATE_MENU });
    await datesSwitch.press("Space");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "true");
    assert.match(await count.textContent(), /^2\//);
    assert.deepEqual(await availability(), on);
    await page.keyboard.press("Escape");
    await page.reload();
    await page.waitForFunction(() => !!window.datesTest);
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
    // The home screen and scheduler do not need the authored question text.
    assert.equal(await page.evaluate(() => !!window.FolioDerivativeClues), false);
    assert.equal(await page.evaluate(() => datesTest.ensureData("derivativeClues")), true);
    assert.equal(await page.evaluate(async () => (await Promise.all([...new Set([...window.DATE_CLUES_INDEX.files, ...window.FACT_CLUES_INDEX.files])].map(p => datesTest.ensureClues(p + "-001")))).every(Boolean)), true);
    // Every populated field is represented, even on a card without dates.
    // A cold CI checkout has no authoring dumps. Compare every offline
    // audit key and answer with the live reader, including split details.
    const offline = require("./question-rows.js").questionRows(require("./card-io.js").loadCards());
    const live = await page.evaluate(() => {
      const { CARDS, worldDateRows, derivativeRows, reviewKey, factKeyOf } = datesTest;
      const dates = [], facts = [];
      for (const card of CARDS) {
        const rows = worldDateRows(card);
        for (const r of rows) dates.push([card.id + "|" + reviewKey(rows, r), r.answer]);
        for (const r of derivativeRows(card)) if (r.kind === "detail") {
          facts.push([card.id + "|" + factKeyOf(card, r), { a: r.answer, b: r.before || "", f: r.after || "", c: r.context || "" }]);
        }
      }
      return { dates, facts };
    });
    for (const kind of ["dates", "facts"]) {
      assert.equal(offline[kind].size, live[kind].length, kind + " audit coverage");
      for (const [k, answer] of live[kind]) assert.deepEqual(offline[kind].get(k), answer, k);
    }

    const coverage = await page.evaluate(() => {
      const { S, CARDS, CARD_BY_ID, derivativeRows, derivativeSource, factQuestion, factAsked, factWritten, factAnswer,
        deckAnswerMode, deckDerivativeQuestions, applyProgress, progressBlob, emptyProgress, cardById,
        rootCollectionOf, CARD_TO_NODE, studyChoices, sectionOf, buildBack, factText, factKey } = datesTest;
      const previous = progressBlob();
      applyProgress(emptyProgress(), true);
      const ids = new Set(), subjects = new Set();
      // These qualifiers can sit in the clue around a more specific
      // answer. A place name or a number must be asked for explicitly.
      const contextWords = new Set(("a about after again age an and around at before begun between by c convention date dating " +
        "disputed ended estimate force from in julian last later least mainly modern more near of on one or over perhaps " +
        "probably revised since than the to tradition traditionally under until up usual with").split(" "));
      const wordsIn = s => s.toLowerCase().match(/[\p{L}\d]+/gu) || [];
      let count = 0, flags = 0, figures = 0, details = 0, unasked = 0;
      const box = document.createElement("div");
      for (const card of CARDS) {
        const node = CARD_TO_NODE[card.id], root = rootCollectionOf(node);
        const rows = derivativeRows(card);
        if (!deckDerivativeQuestions(node.id) || deckAnswerMode(node.id) !== "write") throw Error("Defaults for " + node.id);
        if (!rows.length) {
          if (card.answerDate || card.facts?.length) throw Error("Missing " + card.id);
          continue;
        }
        count++;
        subjects.add(sectionOf(root.id));
        const flag = root.id === "flags";
        if (flag) {
          flags++;
          if (!rows.some(r => r.kind === "design") || rows.some(r => r.kind === "figure" ||
              /population|area|capital|largest city|independence|UN member|wetland|colony/i.test(r.label))) throw Error("Country fact on " + card.id);
        } else {
          const boxes = card.facts || [];
          for (const [index, [label, value]] of boxes.entries()) {
            const row = rows.find(r => r.kind === "figure" && r.index === index);
            if (value === "?" ? row : !row || row.label !== label ||
                row.answer + (row.year ? " (" + row.year + ")" : "") !== value.trim()) throw Error("Box on " + card.id + " " + label);
            if (row) figures++;
          }
        }
        // Check each authored value independently, including repeated
        // labels, dt-sub continuations and the older empty-key format.
        box.innerHTML = card.answerDate || "";
        let label, citeIndex = -1;
        for (const [cell, el] of box.querySelectorAll(".dt-v").entries()) {
          if (!el.classList.contains("dt-sub")) {
            citeIndex++;
            label = el.previousElementSibling.textContent || label;
          }
          const answers = rows.filter(r => r.cell === cell && !r.inKey);
          const countryOnly = flag && (/^(Independence|Republic|Trinitaria|UN membership|Dutch colony|UN member|Protectorate|Wetland listed|Extended|Separate colony|Trusteeship|Collectivity|Ellice Islands)$/.test(label) ||
            (label === "Constitution" && /-(143|169|175|183|220)$/.test(card.id)));
          if (countryOnly || el.textContent.trim() === "?") {
            if (answers.length) throw Error("Unexpected " + label + " on " + card.id);
            continue;
          }
          details++;
          if (!answers.length || answers.some(r => r.citeIndex !== citeIndex || r.label !== label)) throw Error("Missing " + label + " on " + card.id);
          const tested = new Set(answers.flatMap(r => wordsIn(r.answer)));
          if (answers.some(r => r.capital)) {
            for (const r of rows.filter(r => r.kind === "figure" && r.label === "Capital")) {
              wordsIn(r.answer).forEach(w => tested.add(w));
            }
          }
          for (const word of wordsIn(el.textContent)) {
            if (!tested.has(word) && !contextWords.has(word)) throw Error("Missing " + word + " on " + card.id);
          }
        }
        const prompts = new Set();
        for (const row of rows) {
          if (ids.has(row.id) || derivativeSource(row.id) !== card.id || !row.answer.trim() || row.answer === "?") throw Error(row.id);
          ids.add(row.id);
          if (!row.kind) continue;
          const { by, html: prompt } = factAsked(card, row), asked = by !== "none" && by !== "off";
          // Every fact question is written by hand, and one that nobody has written is not asked.
          if (factWritten(card, row) !== asked) throw Error("fact-clues/index.js lags its text at " + row.id + " (" + by + "): run .claude/fact-questions.js index");
          if (!asked) { unasked++; continue; }
          // A full sentence or question, never the bare "term, label, blank".
          if (/<br>[^<?]* · /.test(prompt) || (!/\?<br><span class="blank">[^<]*<\/span>$/.test(prompt) && !/[.?!][’”]?$/.test(prompt)) ||
              /[\u0001-\u0003]/.test(prompt)) throw Error("Not a sentence: " + row.id + " " + prompt);
          if (prompts.has(prompt) || prompt.split('class="blank"').length !== 2 ||
              (flag && !(by === "own" ? /flag|banner|colours|tricolour|ensign|Dannebrog|eagle|arms|Union Jack|dolphins/i : /flag of/i).test(prompt))) throw Error(row.id + " " + prompt);
          if (card.tags?.includes("deity") || row.label === "Domain") {
            box.innerHTML = prompt;
            if ((by !== "own" && !prompt.includes('?<br><span class="blank">')) || /[{}@·]/.test(box.textContent) ||
                box.textContent.toLowerCase().includes(row.answer.toLowerCase())) throw Error(row.id + " " + prompt);
          }
          prompts.add(prompt);
        }
      }
      for (const id of ["langctx:french", "u:french", "review:all", "cotd:added"]) {
        if (deckDerivativeQuestions(id) || deckAnswerMode(id)) throw Error("Options leaked onto " + id);
      }
      const rows = id => derivativeRows(CARD_BY_ID[id]);
      const detailsFor = id => rows(id).filter(r => r.kind === "detail").map(r => {
        box.innerHTML = factQuestion(CARD_BY_ID[id], r);
        return box.textContent;
      });
      const jupiter = detailsFor("rm-904");
      if (jupiter.length !== 4 || !jupiter[0].includes("Which four aspects of nature did the Romans believe Jupiter governed?") ||
          !jupiter[1].includes("Greek god") || !jupiter[2].includes("emblems") ||
          !jupiter[3].includes("two goddesses")) throw Error(jupiter);
      for (let n = 1; n <= 300; n++) {
        // Two dated rows on one card can also ask for the rest of the row, so later cards may have a fifth.
        const id = "me-" + String(n).padStart(3, "0");
        const questions = rows(id);
        const covered = new Set(questions.map(row => row.citeIndex));
        if ((n <= 100 ? questions.length !== 4 : questions.length < 4) || covered.size !== 4 ||
            questions.some(row => !CARD_BY_ID[id].dateCites?.[row.citeIndex]?.length)) {
          throw Error(id + " needs four cited derivative questions");
        }
      }
      // A fact and its date can produce two prompts from the same source row.
      const batches = [
        ["astro-", 701], ["astro-", 801], ["astro-", 901], ["bio-", 801], ["bio-", 901], ["phi-", 101], ["phi-", 201],
        // The six intervening Palaeontology cards came from Dinosaurs.
        ["pal-", 141, 144], ["pal-", 148, 194], ["pal-", 196, 201], ["pal-", 203, 206], ["pal-", 208, 246],
      ];
      for (const [prefix, first, last = first + 99] of batches) for (let n = first; n <= last; n++) {
        const id = prefix + n;
        const questions = rows(id);
        const covered = new Set(questions.map(r => r.citeIndex));
        if (first === 901 || prefix === "phi-" || prefix === "pal-") {
          const card = CARD_BY_ID[id];
          // Marcus Aurelius has a separate prompt for his age at death.
          const expected = id === "phi-220" ? 5 : 4;
          if ((prefix === "bio-" || prefix === "phi-") && (questions.length !== expected || questions.some(row => factAsked(card, row).by !== "own"))) {
            throw Error(id + " needs " + expected + " authored fact questions");
          }
          if (prefix === "pal-" && (questions.length !== 4 || questions.some(row => row.kind && factAsked(card, row).by !== "own"))) {
            throw Error(id + " needs four authored fact or date questions");
          }
          for (const row of questions) {
            box.innerHTML = row.kind ? factQuestion(card, row) : datesTest.worldDateQuestion(card, row);
            const written = row.kind ? factWritten(card, row) : datesTest.dateWritten(card, row);
            if (!written || !card.dateCites?.[row.citeIndex]?.length || box.querySelectorAll(".blank").length !== 1 ||
                /[{}@]/.test(box.textContent) || box.textContent.toLowerCase().includes(row.answer.toLowerCase())) {
              throw Error(row.id + " " + box.textContent);
            }
          }
        }
        for (let i = 0; i < 4; i++) {
          if (!covered.has(i)) throw Error(id + " missing a derivative for data row " + (i + 1));
        }
      }
      const ww2 = CARDS.filter(c => c.id.startsWith("ww2-"));
      let dates = 0, wwDetails = 0;
      for (const card of ww2) {
        for (const row of derivativeRows(card)) {
          const prompt = row.kind ? factQuestion(card, row) : datesTest.worldDateQuestion(card, row);
          box.innerHTML = prompt;
          if (/[{}@·]|\b(?:linked to|dates? to)\b|^For |\b(on|in|during|from) _____ \1\b/.test(box.textContent) ||
              box.querySelectorAll(".blank").length !== 1) throw Error(row.id + " " + prompt);
          if (row.kind) {
            if (!factWritten(card, row)) continue;
            wwDetails++;
            if (row.answer.length > 2 && box.textContent.toLowerCase().includes(row.answer.toLowerCase())) {
              throw Error("Detail visible in " + row.id);
            }
          } else {
            dates++;
            if (datesTest.worldDateQuestion({ ...card, abstract: "" }, row) !== prompt) throw Error("Cold prompt " + row.id);
          }
        }
      }
      if (dates < 2453 || wwDetails < 753) throw Error("Lost World War II questions");
      if (datesTest.worldDateKey("13 August to 12 November 1937") !== datesTest.worldDateKey("13 August – 12 November 1937")) {
        throw Error("Written date ranges must accept both separators");
      }
      const location = rows("ww2-097").find(r => r.label === "Location");
      const where = factQuestion(CARD_BY_ID["ww2-097"], location);
      if (!where.includes("Chinese armies") || where.includes("Shanghai")) throw Error(where);
      if (!rows("ww2-046").some(r => r.answer.includes("nine months served"))) throw Error("Missing prison term units");
      for (const id of ["ww2-033", "wh-907", "us-793"]) {
        for (const [level, clue] of [["381.17", "high before"], ["41.22", "low after"]]) {
          const row = rows(id).find(r => r.kind === "detail" && r.answer.includes(level));
          if (!row || !factQuestion(CARD_BY_ID[id], row).includes(clue)) throw Error("Ambiguous Dow level on " + id);
        }
      }
      if (!rows("wh-627").some(r => r.answer === "2 May 1519") ||
          !rows("wh-627").some(r => r.answer === "67") ||
          !rows("wh-483").some(r => r.answer === "1194") ||
          !rows("gw-016").some(r => r.answer === "Geneva") ||
          !rows("gw-016").some(r => r.answer === "1954") ||
          !rows("fl-037").some(r => r.answer === "December 1964") ||
          !rows("fd-037").some(r => r.answer === "December 1964") ||
          !rows("wh-627").some(r => r.answer === "near Vinci, Tuscany") ||
          !rows("wh-124").some(r => r.answer === "over 8 metres tall")) throw Error("Lost mixed details");
      if (factKey("China") === factKey("Hina") || factKey("1.46B") === factKey("146B")) throw Error("Fact comparison");
      const area = rows("gw-001").find(r => r.label === "Area");
      const units = S.settings.units;
      S.settings.units = "imperial";
      if (!factText(area.answer).includes("sq mi")) throw Error("Imperial area");
      S.settings.units = "metric";
      if (factKey(factText(area.answer)) !== factKey("3287263 km2")) throw Error("Metric area");
      S.settings.units = units;
      const learned = { crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
      for (const id of ["geo-902", "gw-001", "gw-114", "fl-001", "fd-143", "art-001", "phi-017", "eg-002", "astro-112"]) {
        const leaf = CARD_TO_NODE[id], card = CARD_BY_ID[id];
        S.deckOpts[leaf.id] = { answerMode: "choice" };
        S.cards[id] = learned;
        box.innerHTML = buildBack(card);
        if (box.querySelector(".dt, .av-row, .card-facts, .ans-side")) throw Error("Data on " + id);
        for (const row of rows(id).filter(r => r.kind ? factWritten(card, r) : datesTest.dateWritten(card, r))) {
          const c = cardById(row.id);
          if (!c || c.answer !== (row.kind ? factAnswer(card, row) : factText(row.answer))) throw Error("Not unlocked " + row.id);
          const choices = studyChoices(c, leaf, 42);
          if (!choices || !choices.includes(c) || new Set(choices.map(o => factKey(o.answer))).size !== choices.length ||
              choices.some(o => rootCollectionOf(CARD_TO_NODE[derivativeSource(o.id)]) !== rootCollectionOf(leaf))) throw Error("Choices " + row.id);
          box.innerHTML = buildBack(c);
          if (box.querySelector(".dt, .av-row, .card-facts, .ans-side")) throw Error("Data on " + row.id);
          if (id === "gw-114" && row.answer === "Singapore" && !c.question.includes("map-card")) throw Error("Missing map clue");
          S.cards[row.id] = learned;
        }
      }
      applyProgress(previous, true);
      return { questions: ids.size, unasked, cards: count, flags, figures, details, subjects: [...subjects].sort() };
    });
    assert.deepEqual(coverage.subjects, ["Geography", "History", "Philosophy", "Science", "The Arts"]);
    console.log("Verified derivative coverage and choices", coverage);
    const audit = await page.evaluate(async historyOnly => {
      const { CARDS, worldDateRows, worldDateQuestion, worldDateKey, ensureCardExtra, dateWritten } = datesTest;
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
      let hidden = 0;
      const ids = new Set(), faults = [], empty = [], questions = [], counts = {};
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
        for (const row of rows) {
          // Only a question written by hand is ever asked (docs/date-questions.md).
          if (!dateWritten(card, row)) { questions.push([row.id, ""]); hidden++; continue; }
          const q = worldDateQuestion(card, row);
          if (!card.answerDate.includes(row.answer) || !row.answer.match(/\d/) || ids.has(row.id) ||
              datesTest.derivativeSource(row.id) !== card.id ||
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
          questions.push([row.id, q]);
          prompts.add(q);
          ids.add(row.id);
        }
      }
      if (worldDateKey("c. 10,500 BCE") !== worldDateKey("10500 BC") ||
          worldDateKey("10,501 BC") === worldDateKey("10500 BC")) faults.push("typed dates");
      return { empty, faults, hidden, count: ids.size, counts, questions };
    }, historyOnly);
    const questionsFor = id => audit.questions.filter(([key]) => key.startsWith(id + "-date-"))
      .map(([, q]) => q.replace(/<[^>]+>/g, ""));
    // Separate visits from discovery, disputed dates from one another and joint from sole rule.
    const chauvet = questionsFor("fr-008");
    assert.match(chauvet[0], /first known human visits to Chauvet Cave took place _____/);
    assert.match(chauvet[1], /returned to Chauvet Cave _____/);
    assert.match(chauvet[2], /Three cavers entered Chauvet Cave on _____/);
    const baptism = questionsFor("fr-063");
    assert.match(baptism[0], /traditional date of _____ for the baptism of Clovis/);
    assert.match(baptism[1], /as late as Christmas in _____/);
    const louis = questionsFor("fr-091");
    assert.match(louis[1], /Louis the Pious joint emperor at Aachen on _____/);
    for (let i = 1; i <= 100; i++) {
      const id = "me-" + String(i).padStart(3, "0");
      assert.equal(questionsFor(id).length, 1, id);
    }
    assert.match(questionsFor("me-100")[0], /published on _____ combined an archaeological survey/);
    assert.match(questionsFor("me-140")[0], /_____.*painted pottery they found there later gave a name/);
    assert.equal(questionsFor("me-197").length, 2);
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
    assert.match(questionsFor("wh-437")[0], /founding of the Greek settlement of Byzantion to _____, centuries before Constantine built Constantinople/);
    assert.match(questionsFor("wh-437")[1], /inaugurated Constantinople on _____/);
    assert.match(questionsFor("ww2-001")[3], /signed the instrument of surrender aboard the battleship Missouri in Tokyo Bay on _____/);
    assert.match(questionsFor("ww2-020")[0], /presented its report on German reparations on _____/);
    assert.match(questionsFor("ww2-121")[2], /signed the Munich Agreement on _____/);
    assert.match(questionsFor("ww2-148")[2], /French declaration of war against Germany took effect on _____/);
    assert.match(questionsFor("rm-908")[0], /at Satricum in the period _____/);
    assert.match(questionsFor("rm-908")[1], /perhaps on _____/);
    assert.match(questionsFor("ww2-567")[1], /revived the system on _____/);
    assert.match(questionsFor("ww2-699")[0], /Second World War from _____/);
    assert.match(questionsFor("ww2-795")[0], /broadened Paragraph 175 on _____/);
    assert.match(questionsFor("ww2-795")[3], /parliament voted on _____ to overturn/);
    assert.match(questionsFor("ww2-832")[1], /received the first awards on _____/);
    assert.match(questionsFor("ww2-897")[2], /army model entered service on _____/);
    assert.match(questionsFor("ww2-920")[1], /Quartermaster General on _____/);
    assert.match(questionsFor("ww2-772")[2], /Horthy ordered a halt to mass deportations on _____/);
    assert.match(questionsFor("ww2-958")[1], /came into force on _____/);
    assert.match(questionsFor("ww2-033")[1], /nearly 13% on _____.*Black Monday/);
    assert.match(questionsFor("ww2-033")[2], /nearly 12% on _____.*Black Tuesday/);
    const nazism = questionsFor("ww2-043");
    assert.match(nazism[0], /^The German Workers’ Party, from which Nazism grew, was founded in Munich on _____,/);
    assert.match(nazism[2], /German Workers’ Party.*adopted the name National Socialist German Workers’ Party/);
    assert.match(nazism[3], /Nazi Party’s 25-point programme, published in _____/);
    assert.match(questionsFor("ww2-046")[2], /ban on the Nazi Party.*Beer Hall Putsch/);
    assert.match(questionsFor("us-375")[1], /formed the Anti-Masonic Party in _____/);
    assert.match(questionsFor("rm-091")[0], /Roman Republic began in _____.*two consuls/);
    assert.match(questionsFor("wh-499")[2], /monks.*left the island.*_____.*Cuthbert/);
    assert.match(questionsFor("gr-484")[0], /sigma.*Coinage Decree.*_____/);
    assert.match(questionsFor("gr-484")[1], /Aristophanes.*_____.*Birds/);
    assert.match(questionsFor("gr-654")[2], /ran a pottery workshop.*during _____/);
    assert.match(questionsFor("gr-780")[2], /^When .* in _____, .*Antioch became the capital/);
    if (!historyOnly) {
      const psychology = questionsFor("ps-001");
      assert.match(questionsFor("bio-196")[0], /_____.*oxygen.*atmosphere/);
      assert.match(questionsFor("bio-109")[0], /cell culture.*_____.*frog embryo cells/);
      assert.match(questionsFor("bio-109")[1], /cell culture.*_____.*Henrietta Lacks.*HeLa/);
      assert.equal(questionsFor("astro-475").length, 1, "CP 1919 is a pulsar designation");
      assert.match(questionsFor("astro-475")[0], /PSR B1919\+21.*_____.*pulses/);
    }
    assert.match(questionsFor("wh-353")[3], /who died on _____/);
    assert.match(questionsFor("us-001")[1], /census of _____/);
    assert.match(questionsFor("wh-879")[3], /retook Fort Douaumont on _____/);
    assert.deepEqual(audit.faults, []);
    assert.deepEqual(audit.empty.sort(), ["wh-079","wh-192","wh-216","wh-229","wh-378","wh-379","wh-461","wh-471","wh-503","wh-608","wh-728"]);
    // The eager index must know every stored question, or it is hidden in silence: date-questions.js index.
    assert.deepEqual(await page.evaluate(() => Object.entries(window.FOLIO_DATE_CLUES).flatMap(([id, own]) => {
      const card = datesTest.CARD_BY_ID[id];
      return card && datesTest.worldDateRows(card).filter(r => datesTest.dateWritten(card, r)).length >= Object.keys(own).length ? [] : [id];
    })), []);
    const issues = [];
    const lengths = audit.questions.filter(([, q]) => q).map(([id, q]) => {
      // The exclamation mark belongs to the proper name of the Wow! signal.
      checkQuestion(q.replace(/Wow! signal/g, "Wow signal"), id, issues);
      return words(q);
    });
    assert.deepEqual(issues, []);
    console.log("Verified", audit.count, historyOnly ? "History date questions," : "History and Science date questions,", Math.min(...lengths), "to", Math.max(...lengths), "words.", audit.hidden, "not written and not asked.", audit.counts);

    // Exercise live scheduling and collection-local choices outside World History too.
    await page.evaluate(() => {
      const { S, CARD_BY_ID, worldDateRows, cardById, entryCardIds, cardLeaves, worldDateChoices,
        updateDerivativeQueue, derivativeSource, rootCollectionOf, CARD_TO_NODE } = datesTest;
      const examples = {
        "eg-001": "c. 3000 BCE", "gr-001": "c. 3100 – 1050 BCE", "rm-343": "July 100 BCE",
        "ww2-001": "7 July 1937", "us-001": "1924", "ru-734": "21 September 1993",
        "cnh-171": "c. 475 (or 453) – 221 BCE", "jp-001": "3 May 1947",
        "ko-849": "2007", "in-001": "c. 50 million years ago", "ps-182": "1962",
        "bio-196": "c. 2.46 – 2.43 billion years ago", "astro-099": "c. 3.9 billion years ago", "pal-636": "c. 233 million years ago", "ec-045": "1953"
      };
      for (const [id, answer] of Object.entries(examples)) {
        const rows = worldDateRows(CARD_BY_ID[id]).slice();
        if (rows[0]?.answer !== answer) throw Error(id + " missing " + answer);
        rows.splice(0, rows.length, ...worldDateRows(CARD_BY_ID[id]).filter(r => datesTest.dateWritten(CARD_BY_ID[id], r)));
        const leaf = cardLeaves(id)[0].id;
        S.deckOpts[leaf] = { dataQuestions: true };
        const visible = () => entryCardIds(leaf).filter(x => x.startsWith(id + "-date-"));
        let parent = id;
        for (const [i, row] of rows.entries()) {
          S.cards[parent] = { crit: ["2025-01-01", "2025-01-02"] };
          if (visible().length !== i || cardById(row.id)) throw Error(row.id + " unlocked too early");
          S.cards[parent].crit.push("2025-01-03");
          const date = cardById(row.id);
          const queue = updateDerivativeQueue([], { type: "card", id: parent }, parent, false);
          if (date?.answer !== datesTest.historyDateText(row.answer) ||
              datesTest.worldDateKey(date.answer) !== datesTest.worldDateKey(row.answer) ||
              visible().length !== i + 1 || queue[0] !== row.id ||
              cardLeaves(row.id)[0].id !== leaf) throw Error(row.id + " not offered after mastery");
          if (!i) {
            const choices = worldDateChoices(date, () => 0.4);
            const root = rootCollectionOf(CARD_TO_NODE[id]);
            if (new Set(choices.map(c => c.answer)).size !== 4 || choices.some(c => /[()[\]]/.test(c.answer)) ||
                choices.some(c => rootCollectionOf(CARD_TO_NODE[derivativeSource(c.id)]) !== root)) {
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

    // The answer stands in mid-sentence: "from X to Y", "between X and Y", no capital on "late".
    assert.deepEqual(await page.evaluate(() => [["gr-499", "Carved"], ["ww2-097", "Date"], ["gr-384", "Date"]].map(([id, label]) => {
      const { S, CARD_BY_ID, worldDateRows, cardById } = datesTest, rows = worldDateRows(CARD_BY_ID[id]);
      for (const x of [id, ...rows.map(r => r.id)]) S.cards[x] = { crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
      const leaf = datesTest.cardLeaves(id)[0].id;
      S.deckOpts[leaf] = { dataQuestions: true };
      const a = cardById(rows.find(r => r.label === label).id).answer;
      for (const x of [id, ...rows.map(r => r.id)]) delete S.cards[x];
      delete S.deckOpts[leaf];
      return a;
    })), ["447 and 438 BCE", "13 August to 12 November 1937", "c. 546 to 540 BCE"]);

    // A date question nobody has written is left out of every queue, and its schedule is kept for when it is.
    assert.deepEqual(await page.evaluate(() => {
      const { S, worldDateRows, CARD_BY_ID, cardById, entryCardIds } = datesTest, index = window.DATE_CLUES_INDEX;
      const row = worldDateRows(CARD_BY_ID["gr-008"])[0].id, leaf = datesTest.cardLeaves("gr-008")[0].id, all = index.gr;
      S.deckOpts[leaf] = { dataQuestions: true };
      S.cards["gr-008"] = { crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
      S.cards[row] = { crit: ["2025-01-04"] };
      const asked = () => [!!cardById(row), entryCardIds(leaf).includes(row), S.cards[row].crit.length];
      const before = asked();
      index.gr = all.slice(0, 8) + "0" + all.slice(9);
      const without = asked();
      index.gr = all;
      const after = asked();
      delete S.cards["gr-008"]; delete S.cards[row]; delete S.deckOpts[leaf];
      return [before, without, after];
    }), [[true, true, 1], [false, false, 1], [true, true, 1]]);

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
        ["wh-001", "Began", "c. 2.6 million years ago"], ["wh-012", "Lived", "c. 3, 2.8 or 2.3 million years ago"],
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
      if (worldDateRows(CARD_BY_ID["wh-627"]).length !== 4) throw Error("Expected four legacy date IDs before the extra facts");
      Object.assign(datesTest, { prior, dates, scope });
      route("study", { scope });
      return dates;
    });
    assert.deepEqual(dates.map(r => r.answer), ["c. 10,500 BCE", "c. 11,000 – 10,300 years ago", "c. 3000 BCE"]);
    const question = page.locator(".study-card .question");
    const reveal = async () => { await page.click("#reveal-btn"); await page.waitForSelector(".grade.easy"); };
    const grade = async () => { await page.click(".grade.easy"); };
    const info = () => page.locator("#revealInner").evaluate(el => {
      if (el.querySelector(".dt, .av-row, .card-facts, .ans-side")) throw Error("Data section on reveal");
      return [".answer .val", ".abstract", ".src-list"].map(s => el.querySelector(s)?.textContent);
    });
    const answerCites = () => page.locator("#revealInner .answer sup.fn").evaluateAll(els => els.map(el => Number(el.dataset.fn)));
    await question.waitFor();
    assert.equal(await page.evaluate(() => datesTest.cardById(datesTest.dates[0].id)), null);
    await reveal();
    const original = await info();
    assert.equal(original[0], "Jericho");
    assert.ok(original.every(Boolean));
    const expectedCites = await page.evaluate(() => {
      const { CARD_BY_ID, dateLineRowCites } = datesTest;
      const source = CARD_BY_ID["wh-124"];
      return dateLineRowCites(source, source.answerDate).map(r => r.nums);
    });
    assert.ok(expectedCites[0].length);
    assert.deepEqual(await answerCites(), []);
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
    assert.deepEqual(firstReveal.slice(1), original.slice(1));
    assert.deepEqual(await answerCites(), expectedCites[0]);
    assert.equal(await page.locator(".date-term").textContent(), "Jericho");
    await checkDateTerm();
    assert.equal(await color(".answer .val"), answerColor);
    if (process.env.DATE_SHOT) await page.screenshot({ path: process.env.DATE_SHOT });
    await grade();
    await page.waitForSelector(".session-summary");
    assert.deepEqual(await page.locator(".sc-metrics b").allTextContents(), ["1", "1"]);
    const result = await page.evaluate(() => {
      const { S, dates, scope, grade, prior, atCriterion, buildSession, cardById, entryPiles, entryCardIds,
        gameCardIdSet, deckDoneToday, reviewQueue, route, updateDerivativeQueue } = datesTest;
      const first = dates[0].id, second = dates[1].id;
      grade(first, "easy");
      const sameDay = S.cards[first].crit.length;
      const done = deckDoneToday(scope.id);
      if (cardById(second)) throw Error("Second date unlocked in one day");
      S.cards[first] = prior(3, false);
      const reserved = updateDerivativeQueue(["wh-125"], scope, first, false);
      if (reserved.length !== 1 || reserved[0] !== second) throw Error("Date did not take the available new slot");
      S.deckOpts[scope.id].newPerDay = 0;
      if (updateDerivativeQueue([], scope, first, false).length || buildSession(scope).queue.length) throw Error("Exceeded daily cap");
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
    await grade();
    await page.waitForFunction(() => document.querySelector(".date-term") && document.querySelector(".question").textContent.includes("stone tower"));
    await page.setViewportSize({ width: 375, height: 820 });
    await reveal();
    assert.equal(await page.locator(".blank-graded").textContent(), dates[1].answer);
    assert.equal((await info())[0], dates[1].answer);
    await checkDateTerm();
    assert.equal(await color(".answer .val"), answerColor);
    assert.deepEqual(await answerCites(), expectedCites[1]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    if (process.env.DATE_PHONE) await page.screenshot({ path: process.env.DATE_PHONE });
    // A cold study restore must wait for the wording and allow a failed fetch to be retried.
    // Keep the file offline across any startup re-renders until the retry is visible.
    await page.route("**/derivative-clues.js", r => r.abort());
    await page.reload();
    await page.locator("[data-retry-question]").waitFor();
    await page.unroute("**/derivative-clues.js");
    await page.locator("[data-retry-question]").click();
    await page.waitForSelector(".blank-graded");
    assert.deepEqual(await answerCites(), expectedCites[1]);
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
    for (const [id, mode, expected, index = 0] of [
      ["gr-231", "write", "c. 950 BCE"], ["cnh-171", "choice", "c. 475 or 453 – 221 BCE"],
      ["rm-091", "write", "509 BCE"], ["wh-147", "write", "c. 5000 – 3000 BCE"],
      ["rm-904", "write", "the sky, light, rain and thunder"],
      ["rm-904", "choice", "Zeus", 1],
      ["ww2-043", "write", "5 January 1919"],
      ["ww2-033", "write", "3 September 1929"],
      ["ww2-097", "choice", "13 August to 12 November 1937"],
      ["ww2-097", "write", "Shanghai, China", 1],
      ["ww2-010", "write", "1922 – July 1923", 1],
      ["wh-437", "write", "c. 700 – 600 BCE"],
      ...(historyOnly ? [] : [["ps-001", "write", "late 1800s"]])
    ]) {
      await page.evaluate(({ id, mode, index }) => {
        const { S, route, NODE_BY_ID, cardLeaves, CARD_BY_ID, derivativeRows } = datesTest;
        const learned = { status: "review", reps: 3, interval: 3, crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
        const leaf = cardLeaves(id)[0].id;
        S.settings.era = "ce";
        datesTest.applyEra();
        S.active = [leaf];
        S.deckOpts[leaf] = { order: "ordered", answerMode: mode, dataQuestions: true, newPerDay: 0 };
        S.suspended = Object.fromEntries(NODE_BY_ID[leaf].cardIds.filter(x => x !== id).map(x => [x, true]));
        const rows = derivativeRows(CARD_BY_ID[id]);
        S.cards = { [id]: { ...learned, due: Date.now() + 86400000 } };
        for (const row of rows.slice(0, index)) S.cards[row.id] = { ...S.cards[id] };
        S.cards[rows[index].id] = { ...learned, due: Date.now() - 86400000 };
        route("study", { scope: { type: "deck", id: leaf } });
      }, { id, mode, index });
      await question.locator(".date-term").waitFor().catch(async e => { throw Error(id + " " + mode + " was not asked: " + await page.locator("#view, main").first().innerText() + "\n" + e.message); });
      if (id === "rm-904") {
        assert.equal(await question.locator(".fact-term").textContent(), "Jupiter");
        assert.match(await question.textContent(), index ? /Which Greek god/ : /Which four aspects of nature/);
        assert.equal((await question.textContent()).includes(expected), false);
      }
      if (id === "ww2-043") {
        assert.equal(await question.locator(".date-term").textContent(), "Nazism");
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (process.env.DATE_PARTY) await page.screenshot({ path: process.env.DATE_PARTY });
      }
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
      if (id === "rm-904") assert.deepEqual(await answerCites(), index ? [3, 1] : [1, 2]);
      if (id === "wh-437" || id === "ww2-097" || id === "rm-904") {
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (process.env.DATE_REVIEW) await page.screenshot({ path: process.env.DATE_REVIEW + "-" + id + "-" + index + ".png" });
      }
      if (id === "ww2-033") {
        assert.deepEqual(await answerCites(), [1]);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (process.env.DATE_DOW) await page.screenshot({ path: process.env.DATE_DOW });
      }
      if (id === "rm-091") {
        if (process.env.DATE_ROME) await page.screenshot({ path: process.env.DATE_ROME });
      } else if (id === "gr-231") {
        if (process.env.DATE_SPARTA) await page.screenshot({ path: process.env.DATE_SPARTA });
      } else if (id === "ps-001") {
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        if (process.env.DATE_PSYCHOLOGY) await page.screenshot({ path: process.env.DATE_PSYCHOLOGY });
      }
      await grade();
      await page.waitForSelector(".session-summary");
    }
    // Exercise the new profile defaults and non-date reveals on mobile.
    await page.evaluate(() => {
      const { S, applyProgress, emptyProgress, route } = datesTest;
      applyProgress(emptyProgress());
      S.active = ["geo-world", "flags", "art", "phil"];
      route("home");
    });
    await hold("geo-world");
    assert.equal(await datesSwitch.getAttribute("aria-checked"), "true");
    assert.equal(await page.locator('[data-act="answer"] .dm-cyval').textContent(), "Write");
    if (process.env.DERIVATIVE_MENU) await page.locator(".dm-box").screenshot({ path: process.env.DERIVATIVE_MENU });
    await page.keyboard.press("Escape");
    // The menu suppresses the click from a long press. Let that guard
    // expire before the next test clicks Reveal on a different screen.
    await page.waitForFunction(() => datesTest.holdReleased());
    for (const [id, label, expected] of [["gw-001", "Capital", "New Delhi"], ["fd-001", "Design", "saffron"]]) {
      await page.evaluate(({ id, label }) => {
        const { S, route, derivativeRows, CARD_BY_ID, cardLeaves } = datesTest;
        const leaf = cardLeaves(id)[0].id;
        const rows = derivativeRows(CARD_BY_ID[id]);
        const target = rows.findIndex(r => r.label === label);
        const learned = { status: "review", reps: 3, due: Date.now() + 86400000, crit: ["2025-01-01", "2025-01-02", "2025-01-03"] };
        S.cards = { [id]: learned };
        for (const r of rows.slice(0, target)) S.cards[r.id] = { ...learned };
        if (label === "Design") S.deckOpts[leaf] = { answerMode: "choice" };
        route("study", { scope: { type: "ids", ids: [rows[target].id] } });
      }, { id, label });
      await question.locator(".fact-term").waitFor();
      if (label === "Capital") {
        await page.getByLabel("Type the missing fact").fill("new delhi");
        await reveal();
        assert.equal(await question.locator(".ch-ok").textContent(), expected);
        assert.equal(await page.locator("#revealInner .cf-tile").count(), 0);
        if (process.env.DERIVATIVE_SHOT) await page.screenshot({ path: process.env.DERIVATIVE_SHOT });
      } else {
        assert.equal(await options.count(), 4);
        await options.filter({ hasText: expected }).click();
        await page.waitForSelector(".grade.easy");
        assert.equal(await page.locator("#revealInner .card-facts, .draw-pad").count(), 0);
      }
      assert.equal((await info())[0], expected);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await grade();
      await page.waitForSelector(".session-summary");
    }
    assert.deepEqual(errors, []);
    console.log("Passed study, reveal, scheduling, undo, limits, choices, reload, lapse, reset and mobile derivative questions.");
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
