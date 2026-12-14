import assert from "node:assert/strict";
import test from "node:test";
import { skillReviewRequest, type Band, type GameCatalog, type GamePack, type GameRound, type Island, type PlayRequest } from "../src/lib/game/model.ts";
import { advanceRun, earnedTrophies, energyLeft, localDay, newProfile, reviewRound, runKey, scheduledReviews, stageScore, stageUnlocked, startRun, submitAnswer, weekPlayed } from "../src/lib/game/progress.ts";
import { nextReviewVariant } from "../src/lib/game/reviewVariants.ts";
import { binaryAnswer, binaryTrace, gradeAnswer, loopTrace, placeCard, robotTrace, roundPlayback, solution } from "../src/lib/game/rules.ts";
import { softPop, springToward } from "../src/lib/game/motion.ts";
import { parseProfile } from "../src/lib/game/storage.ts";
import { arcadeIntro, nextCoachStep } from "../src/lib/game/arcadeIntro.ts";
import { gameCard } from "../src/lib/game/recall.ts";
import { decodeCards, updateCards } from "../src/lib/recallDeck.ts";

const today = new Date(2026, 11, 10, 14);
const tomorrow = new Date(2026, 11, 11, 7);
const base = {
  id: "dem-den-16", title: "Chọn bộ đếm", skill: "do-rong-bit", prompt: "Lưu số 16", hint: "Tính 2^n − 1",
  explanation: "16 vừa 5 bit", machine: "cong-bit", source: {
    id: "cong-nhi-phan-va-tran-so", title: "Cộng nhị phân", url: "/bai-hoc/cong-nhi-phan-va-tran-so/#thuc-hanh-cung-bip",
    topic: "Biểu diễn thông tin", grades: [10],
  },
} as const;
const round: GameRound = { ...base, source: { ...base.source, grades: [10] }, kind: "width", value: 16, choices: [4, 5, 6], answer: 5 };
const rounds = { [round.id]: round };

function island(band: Band): Island {
  return {
    band, title: "Xưởng dữ liệu", description: "Sửa bộ đếm", part: "Bộ đếm", trophy: "Kỹ sư", rounds,
    stages: [
      { id: "luyen-bit", title: "Luyện bit", description: "Đếm bit", rounds: [round.id] },
      { id: "sua-may", title: "Sửa máy", description: "Chọn bộ đếm", rounds: [round.id], boss: true },
    ],
  };
}
const catalog: GameCatalog = { "tieu-hoc": island("tieu-hoc"), thcs: island("thcs"), thpt: island("thpt") };
const pack: GamePack = { version: 1, band: "thpt", rounds };
const journey: PlayRequest = { band: "thpt", mode: "hanh-trinh", id: "luyen-bit" };

test("Sổ câu hay quên mở đúng bài, giữ biến thể gần nhất và hẹn ôn khi làm đúng", () => {
  const card = gameCard(round,"thpt");
  assert.equal(card.href,"/game/choi/?dao=thpt&che-do=luyen&man=dem-den-16");
  const variant = gameCard(nextReviewVariant([round],2,round.id)!,"thpt");
  const rows = updateCards(updateCards([],card,"miss"),variant,"miss");
  assert.equal(rows.length,1);
  assert.deepEqual(rows[0],{...variant,schedule:rows[0].schedule});
  assert.equal(updateCards(rows,card,"remember")[0].schedule?.stage,1);
});

test("các thao tác Bíp hướng dẫn hoàn thành đúng lượt mẫu trên từng loại bàn", () => {
  const examples: GameRound[] = [
    ...(["order", "predict", "repair"] as const).map((mode) => ({
      ...round, kind: "robot" as const, mode, start: 12, facing: 0, goal: 11, cards: ["left", "forward"] as ("left" | "forward")[], answer: [0, 1],
    })),
    ...(["linear", "binary"] as const).flatMap((method) => [undefined, 3].map((proposed) => ({
      ...round, kind: "search" as const, dataset: "mau", method, target: 8, inspected: 1, proposed, answer: 1,
      values: [2, 4, 6, 8], checked: [0], low: 0, high: 3, result: "Xét ô kế bên.",
    }))),
    { ...round, kind: "debug", current: [1, 3], expected: 6, choices: [[1, 3], [1, 4]], answer: 1 },
    { ...round, kind: "screen", target: ["a", "b"], cards: ["b", "a"], answer: [1, 0] },
    { ...round, kind: "bits", left: "01", right: "01", expected: "10" },
    round,
  ];

  for (const example of examples) {
    const card = gameCard(example,"thpt");
    assert.deepEqual(decodeCards(JSON.stringify([card])),[card]);
    assert(card.question.includes(example.prompt));
    assert(card.answer.includes(example.explanation));
    const intro = arcadeIntro(example);
    let answer = intro.round.kind === "bits" ? [0, 0, 0, 0] : [];
    for (const step of intro.steps) {
      assert.equal(nextCoachStep(intro, answer), step);
      answer = step.answer;
    }
    assert.equal(nextCoachStep(intro, answer), undefined);
    assert.ok(gradeAnswer(intro.round, answer), example.kind);
  }
});

test("hồ sơ cũ giữ kỷ lục và lưu riêng máy đã làm thử", () => {
  const old = { ...newProfile(), arcade: { "thpt:arcade:cong-bit": 3 }, arcadeIntro: undefined, skillReviews: undefined };
  const migrated = parseProfile(JSON.stringify(old));
  assert.ok(migrated);
  assert.deepEqual(migrated.arcade, old.arcade);
  assert.deepEqual(migrated.arcadeIntro, {});
  assert.deepEqual(migrated.skillReviews, {});
  const saved = parseProfile(JSON.stringify({ ...migrated, arcadeIntro: { "cong-bit": true } }));
  assert.deepEqual(saved?.arcadeIntro, { "cong-bit": true });
  assert.deepEqual(saved?.mastered, {});
});

test("lượt ôn dùng đúng kỹ năng, đổi dữ liệu và chỉ dời lịch khi ôn đúng vào ngày đến hạn", () => {
  const arcade: PlayRequest = { band: "thpt", mode: "arcade", id: "cong-bit" };
  const request = skillReviewRequest("thpt", round);
  const key = runKey(request);
  const originalKey = runKey(arcade);
  const profile = startRun(newProfile(), catalog.thpt, pack, arcade, "arcade-review-source", null, today);
  const mistake = submitAnswer(profile, profile.runs[originalKey], [4], today);
  assert.equal(mistake.skillReviews[key].dueOn, localDay(today));
  assert.equal(scheduledReviews(mistake, catalog).find((item) => item.request.band === "thpt")?.round.id, round.id);

  const practice = startRun(mistake, catalog.thpt, null, request, "practice-review-1", null, today);
  const first = practice.runs[key];
  assert.ok(first);
  assert.equal(first.rounds[0].skill, round.skill);
  assert.deepEqual(first.rounds[0].source, round.source);
  assert.notDeepEqual(first.rounds[0], round);
  const reviewed = submitAnswer(practice, first, solution(first.rounds[0]), today);
  assert.equal(reviewed.skillReviews[key].dueOn, localDay(tomorrow));
  assert.deepEqual(reviewed.runs[originalKey], mistake.runs[originalKey]);
  for (const field of ["arcade", "stages", "mastered", "review", "bonus", "days"] as const) {
    assert.deepEqual(reviewed[field], mistake[field]);
  }
  assert.deepEqual(parseProfile(JSON.stringify(reviewed)), reviewed);

  const graded = reviewed.runs[key];
  assert.strictEqual(startRun(reviewed, catalog.thpt, null, request, "practice-repeat-2", graded.id, today, graded.revision - 1), reviewed);
  const early = startRun(reviewed, catalog.thpt, null, request, "practice-review-2", graded.id, today, graded.revision);
  const second = early.runs[key];
  assert.notDeepEqual(second.rounds[0], first.rounds[0]);
  const earlyResult = submitAnswer(early, second, solution(second.rounds[0]), today);
  assert.equal(earlyResult.skillReviews[key].dueOn, localDay(tomorrow));

  const queued = earlyResult.runs[key];
  const due = startRun(earlyResult, catalog.thpt, null, request, "practice-review-3", queued.id, tomorrow, queued.revision);
  const third = due.runs[key];
  const dueResult = submitAnswer(due, third, solution(third.rounds[0]), tomorrow);
  assert.equal(dueResult.skillReviews[key].dueOn, "2026-12-14");
  const next = dueResult.runs[key];
  const more = startRun(dueResult, catalog.thpt, null, request, "practice-review-4", next.id, tomorrow, next.revision);
  const fourth = more.runs[key];
  const lastRound = fourth.rounds[0];
  assert.ok(lastRound.kind === "width");
  const wrong = lastRound.choices.find((width) => width !== lastRound.answer)!;
  assert.equal(submitAnswer(more, fourth, [wrong], tomorrow).skillReviews[key].dueOn, localDay(tomorrow));
});

test("hồ sơ cũ có thể ôn và một bài ôn đang mở giữ lại lịch đến hạn của lỗi mới hơn", () => {
  const arcade: PlayRequest = { band: "thpt", mode: "arcade", id: "cong-bit" };
  const request = skillReviewRequest("thpt", round);
  const key = runKey(request);
  const originalKey = runKey(arcade);
  const withArcade = startRun(newProfile(), catalog.thpt, pack, arcade, "arcade-legacy-review", null, today);
  const legacy = parseProfile(JSON.stringify({ ...withArcade, skillReviews: undefined, review: { [round.id]: today.getTime() } }));
  assert.ok(legacy);
  const enrolled = startRun(legacy, catalog.thpt, null, request, "practice-legacy-review", null, today);
  const open = enrolled.runs[key];
  assert.ok(open);
  const newer = submitAnswer(enrolled, enrolled.runs[originalKey], [4], tomorrow);
  const completed = submitAnswer(newer, open, solution(open.rounds[0]), tomorrow);
  assert.equal(completed.skillReviews[key].dueOn, localDay(tomorrow));
  assert.equal(completed.skillReviews[key].stage, 0);
  assert.deepEqual(completed.runs[originalKey], newer.runs[originalKey]);
});

test("từng dạng ôn tạo đề khác khi có một mẫu và giữ câu trả lời cùng kỹ năng với học liệu", () => {
  const examples: GameRound[] = [
    { ...round, machine: "xep-lenh", kind: "robot", mode: "order", start: 12, facing: 0, goal: 11, cards: ["forward", "left"], answer: [1, 0] },
    { ...round, machine: "doan-buoc", kind: "robot", mode: "predict", start: 12, facing: 0, goal: 11, cards: ["left", "forward"], answer: [11] },
    { ...round, machine: "tim-loi", kind: "robot", mode: "repair", start: 12, facing: 0, goal: 11, cards: ["right", "forward"], broken: 1, answer: [1] },
    { ...round, machine: "doan-buoc", kind: "search", dataset: "mau", method: "linear", inspected: 1, target: 8,
      answer: 1, values: [2, 4, 6, 8], checked: [0], low: 1, high: 3, result: "Xét ô kế bên." },
    { ...round, machine: "tim-loi", kind: "debug", expected: 6, current: [1, 3], choices: [[1, 4], [1, 3], [2, 5]], answer: 0 },
    { ...round, machine: "dung-man-hinh", kind: "screen", target: ["a", " b"], cards: [" b", "a", "b"], answer: [1, 0] },
    { ...round, kind: "bits", left: "1111", right: "0001", expected: "10000" },
    round,
  ];
  for (const example of examples) {
    let previous = example;
    for (let turn = 1; turn <= 5; turn++) {
      const variant = nextReviewVariant([example], turn, example.id, previous);
      assert.ok(variant, example.kind);
      assert.notDeepEqual(variant, previous);
      assert.equal(variant.skill, example.skill);
      assert.equal(variant.machine, example.machine);
      assert.deepEqual(variant.source, example.source);
      assert.ok(gradeAnswer(variant, solution(variant)));
      previous = variant;
    }
  }
});

test("vượt biên lưới dừng ở đúng lệnh và bit nhớ nằm bên trái", () => {
  const trace = robotTrace(0, 0, ["forward", "right", "forward"]);
  assert.equal(trace.blockedAt, 1);
  assert.equal(trace.cell, 0);
  assert.deepEqual(binaryAnswer("1111", "0001"), [0, 0, 0, 0, 1, 1, 1, 1]);
  assert.equal(gradeAnswer(round, [6]), false);
  assert.equal(gradeAnswer(round, [5]), true);
});

test("khe thả dùng vị trí trước khi nhấc thẻ và giữ thứ tự hai phía", () => {
  const cards = [2, 0, 1, 4];
  assert.deepEqual(placeCard(cards, 2, 3), [0, 1, 2, 4]);
  assert.deepEqual(placeCard(cards, 4, 1), [2, 4, 0, 1]);
  assert.deepEqual(placeCard(cards, 3, 4), [2, 0, 1, 4, 3]);
  assert.strictEqual(placeCard(cards, 2, 1), cards);
  assert.strictEqual(placeCard(cards, 1, -1), cards);
});

test("diễn biến khớp lệnh quay, số nhớ liền trước và các lượt Python", () => {
  assert.deepEqual(robotTrace(12, 0, ["left", "forward", "right"]).path.map(({ cell, heading }) => [cell, heading]), [[12, 0], [12, -1], [11, -1], [11, 0]]);
  const columns = binaryTrace("1111", "0001", [0, 0, 0, 0, 1, 1, 1, 0]);
  assert.equal(columns[0].carryOut, 1);
  assert.equal(columns[0].carried, 0);
  assert.equal(columns[1].carryIn, 0);
  assert.deepEqual(loopTrace([1, 5]), [{ value: 1, total: 1 }, { value: 2, total: 3 }, { value: 3, total: 6 }, { value: 4, total: 10 }]);
});

test("tua robot giữ mọi tiền tố có thể về đích và chỉ ra đúng lệnh, chỗ sửa hoặc ô đoán sai", () => {
  const order: GameRound = { ...round, machine: "xep-lenh", kind: "robot", mode: "order", start: 12, facing: 0, goal: 7,
    cards: ["left", "right", "forward"], answer: [0, 1, 2] };
  assert.equal(roundPlayback(order, [1, 0, 2], true).fault, undefined);
  assert.equal(roundPlayback(order, [1, 2, 0], true).fault?.frame, 2);
  assert.equal(roundPlayback(order, [1, 2, 0]).fault, undefined);

  const edge: GameRound = { ...order, start: 0, goal: 1, cards: ["forward", "right"], answer: [1, 0] };
  assert.match(roundPlayback(edge, [0, 1], true).fault?.message ?? "", /Lệnh 1.*ra khỏi lưới/);

  const repair: GameRound = { ...order, machine: "tim-loi", mode: "repair", goal: 6,
    cards: ["forward", "right", "forward"], broken: 2, answer: [1] };
  assert.equal(roundPlayback(repair, [2], true).fault?.frame, 2);

  const predict: GameRound = { ...order, machine: "doan-buoc", mode: "predict", answer: [7] };
  assert.equal(roundPlayback(predict, [12], true).fault?.frame, 3);
});

test("tua các máy dữ liệu đánh dấu ô đầu dò, dòng in, cột bit và chiều rộng sai đầu tiên", () => {
  const search: GameRound = { ...round, kind: "search", machine: "doan-buoc", dataset: "mau", method: "linear",
    inspected: 1, target: 8, answer: 1, values: [2, 4, 6, 8], checked: [0], low: 1, high: 3, result: "Xét ô kế bên." };
  assert.equal(roundPlayback(search, [3], true).fault?.frame, 1);
  assert.match(roundPlayback(search, [3], true).fault?.message ?? "", /Ô 1.*chưa xét/);
  const binarySearch: GameRound = { ...search, method: "binary", low: 0, high: 2 };
  assert.match(roundPlayback(binarySearch, [3], true).fault?.message ?? "", /Ô giữa khoảng 0–2 là ô 1/);

  const screen: GameRound = { ...round, kind: "screen", machine: "dung-man-hinh", target: ["a", " b", "c"],
    cards: ["a", " b", "c", "b"], answer: [0, 1, 2] };
  assert.equal(roundPlayback(screen, [0, 3, 2], true).fault?.frame, 2);

  const bits: GameRound = { ...round, kind: "bits", left: "011", right: "001", expected: "100" };
  assert.equal(roundPlayback(bits, [1, 1, 0, 1, 1, 1], true).fault?.frame, 2);
  assert.equal(roundPlayback(bits, binaryAnswer(bits.left, bits.right), true).fault, undefined);

  assert.match(roundPlayback(round, [4], true).fault?.message ?? "", /15.*16/);
  assert.match(roundPlayback(round, [6], true).fault?.message ?? "", /5 bit.*ít nhất/);
});

test("tua lỗi range phân biệt lượt chạy sai, hụt một lượt và chạy dư", () => {
  const loop: GameRound = { ...round, kind: "debug", machine: "tim-loi", expected: 6, current: [1, 3],
    choices: [[1, 4], [1, 3], [1, 5], [2, 5], [1, 1]], answer: 0 };
  const missing = roundPlayback(loop, [1], true);
  assert.equal(missing.frames, 2);
  assert.equal(missing.fault?.frame, 3);
  assert.match(missing.fault?.message ?? "", /thiếu số 3/);
  assert.equal(roundPlayback(loop, [2], true).fault?.frame, 4);
  assert.match(roundPlayback(loop, [2], true).fault?.message ?? "", /dư số 4/);
  assert.equal(roundPlayback(loop, [3], true).fault?.frame, 1);
  assert.equal(roundPlayback(loop, [4], true).fault?.frame, 1);
});

test("lò xo bám đích và xung nảy lắng về điểm xuất phát", () => {
  let spring = { position: 0, velocity: 0 };
  for (let index = 0; index < 90; index++) spring = springToward(spring, 300, 1 / 60);
  assert.ok(Math.abs(spring.position - 300) < .01);
  const pop = softPop(218);
  assert.ok(pop.some((value) => value > 5));
  assert.ok(pop.some((value) => value < 0));
  assert.equal(pop.at(-1), 0);
});

test("vượt màn mở chặng kế, chỉ cấp cúp lần đầu và bỏ thao tác cũ từ tab khác", () => {
  let profile = startRun(newProfile(), catalog.thpt, pack, journey, "journey-first", null, today);
  assert.equal(profile.band, "thpt");
  assert.equal(stageUnlocked(profile, catalog.thpt, 1), false);
  const key = runKey(journey);
  const open = profile.runs[key];
  profile = submitAnswer(profile, open, [5], today);
  assert.strictEqual(submitAnswer(profile, open, [4], today), profile);
  const feedback = profile.runs[key];
  profile = advanceRun(profile, catalog, feedback, today);
  assert.strictEqual(advanceRun(profile, catalog, feedback, today), profile);
  assert.equal(stageUnlocked(profile, catalog.thpt, 1), true);
  const boss = { ...journey, id: "sua-may" };
  const bossKey = runKey(boss);
  for (const attempt of ["first-boss-run", "second-boss-run"]) {
    profile = startRun(profile, catalog.thpt, pack, boss, attempt, profile.runs[bossKey]?.id ?? null, today);
    profile = submitAnswer(profile, profile.runs[bossKey], [5], today);
    profile = advanceRun(profile, catalog, profile.runs[bossKey], today);
    assert.equal(profile.runs[bossKey].earnedTrophy, attempt === "first-boss-run");
    assert.deepEqual(earnedTrophies(profile, catalog), ["thpt"]);
  }
});

test("hết tim chuyển qua hướng dẫn, rồi ôn sạch lỗi với một lượt độc lập", () => {
  let profile = startRun(newProfile(), catalog.thpt, pack, journey, "journey-guide", null, today);
  const key = runKey(journey);
  for (const hearts of [2, 1, 0]) {
    profile = submitAnswer(profile, profile.runs[key], [4], today);
    assert.equal(profile.runs[key].hearts, hearts);
    profile = advanceRun(profile, catalog, profile.runs[key], today);
    assert.deepEqual(profile.runs[key].retryDraft, [4]);
    assert.deepEqual(parseProfile(JSON.stringify(profile))?.runs[key].retryDraft, [4]);
  }
  assert.equal(profile.runs[key].guided, true);
  profile = submitAnswer(profile, profile.runs[key], [5], today);
  profile = advanceRun(profile, catalog, profile.runs[key], today);
  assert.equal(profile.runs[key].phase, "guided-complete");
  assert.equal(stageScore(profile, "thpt", journey.id), undefined);
  assert.equal(reviewRound(profile, catalog.thpt).pending, true);
  const review: PlayRequest = { ...journey, id: round.id, mode: "luyen" };
  profile = startRun(profile, catalog.thpt, pack, review, "practice-once", null, today);
  profile = submitAnswer(profile, profile.runs[runKey(review)], [5], today);
  assert.equal(reviewRound(profile, catalog.thpt).pending, false);
});

test("lượt thưởng chỉ trừ lúc hoàn thành, giới hạn theo ngày và lưu đúng trạng thái dở", () => {
  let profile = newProfile();
  const bonus: PlayRequest = { band: "thpt", id: "ngay", mode: "thuong" };
  const key = runKey(bonus);
  for (const attempt of [0, 1, 2]) {
    profile = startRun(profile, catalog.thpt, pack, bonus, `bonus-run-id-${attempt}`, profile.runs[key]?.id ?? null, today);
    profile = submitAnswer(profile, profile.runs[key], [5], today);
    assert.equal(energyLeft(profile, today), 3 - attempt);
    const restored = parseProfile(JSON.stringify(profile));
    assert.deepEqual(restored, profile);
    profile = advanceRun(restored, catalog, restored.runs[key], today);
    assert.equal(energyLeft(profile, today), 2 - attempt);
  }
  assert.strictEqual(startRun(profile, catalog.thpt, pack, bonus, "bonus-run-id-3", profile.runs[key].id, today), profile);
  assert.equal(energyLeft(profile, tomorrow), 3);
  assert.equal(weekPlayed(profile, tomorrow).filter(({ played }) => played).length, 1);
  assert.equal(parseProfile("{"), null);
  assert.equal(parseProfile(JSON.stringify({ ...profile, version: 2 })), null);
});

test("Shared practice links only start rounds owned by the chosen island", () => {
  const data = island("thpt");
  const profile = newProfile();
  const pack: GamePack = { version: 1, band: "thpt", rounds };
  for (const id of ["constructor", "missing-round"]) {
    assert.equal(startRun(profile, data, pack, { band: "thpt", mode: "luyen", id }, "invalid", null, new Date()), profile);
  }
  const request = { band: "thpt", mode: "luyen", id: round.id } as const;
  const started = startRun(profile, data, pack, request, "teacher", null, new Date());
  assert.equal(started.runs[runKey(request)].rounds[0].id, round.id);
  assert.equal(startRun(started, data, pack, request, "double", null, new Date()), started);
});
