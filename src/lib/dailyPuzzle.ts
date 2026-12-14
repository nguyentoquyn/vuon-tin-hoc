export function localDay(now: Date) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
}

export function dailyPuzzles(day: number) {
  let seed = day;
  function random(limit: number) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 4294967296 * limit);
  }
  const values = new Set<number>();
  while (values.size < 7) values.add(1 + random(25));
  const sorted = [...values].sort((a,b) => a-b);
  const row = [...values].slice(0,5);
  const min = Math.min(...row);
  if (row[0] === min) row.reverse();
  const left = random(2) === 0;
  const target = sorted[(left ? 0 : 4) + random(3)];
  const middle = left ? 1 : 5;
  const pair = [...values].slice(1,7);
  const sums = pair.slice(1).map((value,i) => value + pair[i]);
  const best = Math.max(...sums);
  return [
    {
      name: "Sắp xếp chọn", slug: "sap-xep-chon", values: row,
      prompt: "Để xếp tăng dần, Bíp cần đổi số nào với số đầu tiên?",
      hint: "Tìm số nhỏ nhất trong cả dãy.",
      answers: [row.indexOf(min)],
      explain: () => `Đưa ${min} về đầu dãy bằng cách đổi chỗ với ${row[0]}.`,
    },
    {
      name: "Tìm kiếm nhị phân", slug: "tim-kiem", values: sorted,
      prompt: `Bíp đang tìm ${target}. Đã xét ô giữa là ${sorted[3]}. Ô tiếp theo cần xét là ô nào?`,
      hint: `${target} ${left ? "nhỏ" : "lớn"} hơn ${sorted[3]}. Lấy ô giữa của ba ô bên ${left ? "trái" : "phải"}.`,
      answers: [middle],
      explain: () => `Nửa còn lại gồm ${sorted.slice(middle-1,middle+2).join(", ")}. Bíp xét ${sorted[middle]} trước.`,
    },
    {
      name: "Cửa sổ trượt", slug: "cua-so-truot", values: pair,
      prompt: "Chọn ô bắt đầu của hai số liền nhau có tổng lớn nhất.",
      hint: "Cộng từng cặp cạnh nhau rồi so sánh các tổng. Chọn ô bên trái của cặp.",
      answers: sums.flatMap((sum,i) => sum === best ? [i] : []),
      explain: (i: number) => `${pair[i]} + ${pair[i+1]} = ${best}. Các tổng từ trái sang phải là ${sums.join(", ")}.`,
    },
  ];
}
