import topics from "../data/badgeTopics.json" with { type: "json" };

export function badgeState(index: number, learned: (id: string) => boolean) {
  const {title, lessons} = topics[index];
  const completed = new Set(lessons.filter(learned));
  const count = completed.size;
  const nextLesson = lessons.find(id => !completed.has(id));
  const level = [1,3,6].filter(goal => count >= goal).length;
  const rank = ["", "Đồng", "Bạc", "Vàng"][level];
  const hint = [
    "Hoàn thành 1 bài để mở khóa",
    `Còn ${3-count} bài để lên Bạc`,
    `Còn ${6-count} bài để lên Vàng`,
    "Đã chinh phục",
  ][level];
  return {title, count, level, rank, hint, completed, nextLesson};
}
