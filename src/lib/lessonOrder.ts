import curriculum from "../data/curriculum.json" with { type: "json" };

type Order = { previous?: string; next?: string; prerequisites: string[] };
const orders = new Map<string, Order>();
const topics = new Map(curriculum.map((row) => [row.id, row]));
const first = new Set<string>();
const families = new Map<string, string[]>();
const continuations = new Map<string, string[]>();

// A repeated lesson keeps its earliest placement. Revisiting it in a later
// grade must not send a beginner into a more advanced track.
for (const row of curriculum) {
  const key = JSON.stringify([row.grade, row.track, row.topic]);
  const family = families.get(key) ?? [];
  families.set(key, family);
  const unique = row.lessons.filter((slug) => !first.has(slug));
  const foundations = row.prerequisites.map((id) => topics.get(id)!.lessons[0]);
  for (const [index, slug] of unique.entries()) {
    first.add(slug);
    family.push(slug);
    const prerequisites = [...new Set(foundations.filter((s) => s !== slug))];
    const previous =
      unique[index - 1] ??
      (index === 0 && row.lessons[0] !== slug
        ? row.lessons[0]
        : prerequisites.at(-1));
    orders.set(slug, { previous, next: unique[index + 1], prerequisites });
  }
  for (const id of row.prerequisites) {
    const target = unique[0];
    if (!target) continue;
    const anchor = topics.get(id)!.lessons.at(-1)!;
    const options = continuations.get(anchor) ?? [];
    options.push(target);
    continuations.set(anchor, options);
  }
}

// Only follow an unambiguous branch. Other branches remain available via
// the existing related lesson cards.
for (const [slug, options] of continuations) {
  if (options.length === 1) orders.get(slug)!.next ??= options[0];
}

// Explicit elective sequences. The source catalog is alphabetical in these
// sections, which would otherwise put arrays before a first C++ program.
const paths = [
  "first-program read-input integer-range integer-division-remainder operator-precedence if-else switch for-loop while-sentinel break-continue functions reference-parameters recursion-base-case array-index bounds-sanitizer vector string-characters min-max-scan frequency-array linear-search sort-vector binary-search prefix-sums two-pointers gcd-euclid primality-check sieve-primes"
    .split(" ")
    .map((s) => "cp10-cpp17-" + s),
  [
    "hsg11-dp-chon-phan-tu-khong-ke-nhau",
    "hsg11-dp-tren-vong-tron-khong-ke-nhau",
  ],
  [
    "hsg11-dp-doi-tien-so-dong-xu-it-nhat",
    "hsg11-dp-dem-cach-doi-tien-khong-xet-thu-tu",
  ],
  ["hsg11-dp-lat-bang-hai-hang-domino", "icpc-dp-profile-lat-domino"],
  ["hsg11-dp-tren-do-thi-phu-thuoc", "icpc-dp-tren-dag-dai-nhat-dem"],
  [
    "icpc-cay-lca-rmq-euler",
    "icpc-cay-moi-nhan-tu-lca",
    "icpc-cay-ao-cho-nhom-dinh",
  ],
  ["icpc-cay-dp-chon-dinh-khong-ke", "icpc-cay-dp-ghep-canh"],
  ["icpc-cay-khung-thay-the-canh", "icpc-cay-khung-kiem-dinh-canh-bat-buoc"],
  ["icpc-sang-tuyen-tinh-uoc-nho-nhat", "icpc-sang-phan-doan-khoang-lon"],
  ["icpc-z-array-doi-chieu-tien-to", "icpc-kmp-dem-xuat-hien-tien-to"],
];
const curated = new Set(paths.flat());
function chain(slugs: string[]) {
  for (const [i, s] of slugs.entries()) {
    const entry = orders.get(s)!;
    entry.previous ??= slugs[i - 1];
    entry.next ??= slugs[i + 1];
  }
}
paths.forEach(chain);
for (const family of families.values())
  chain(family.filter((s) => !curated.has(s)));

export function lessonOrder(slug: string): Order {
  const order = orders.get(slug);
  return { ...order, prerequisites: order?.prerequisites.slice() ?? [] };
}
