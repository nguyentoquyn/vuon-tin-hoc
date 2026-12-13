import rows from "../../data/curriculum.json";
import { resources } from "../../lib/resources";
import { resourceUrl } from "../../lib/resourceContract";
import { CONTEST_TRACK } from "../../lib/contest";

export async function getStaticPaths() {
  const cards = new Map((await resources()).map(item => [item.url, item.title]));
  return Array.from(new Set(rows.map(row => row.grade)), grade => ({
    params: { grade: String(grade) },
    props: {
      topics: rows.filter(row => row.grade === grade).map(row => ({
        topic: row.topic,
        track: row.track,
        group: row.track === CONTEST_TRACK ? "contest" : row.track.startsWith("Cốt lõi") ? "core" : "extra",
        outcome: row.outcome,
        status: row.status,
        source: row.source,
        reference: row.reference,
        links: (["bai-hoc", "mo-phong", "tro-choi", "cheatsheet"] as const).flatMap((kind, index) =>
          ([row.lessons, row.activities?.simulations, row.activities?.games, row.activities?.cheatsheets][index] ?? [])
            .map(slug => {
              const url = resourceUrl(kind, slug);
              const title = cards.get(url);
              return { kind, url: title ? url : "", title: title ?? "Cheatsheet dự kiến · " + slug };
            })
        ),
      })),
    },
  }));
}

export type GradeTopics = Awaited<ReturnType<typeof getStaticPaths>>[number]["props"]["topics"];

export function GET({ props }: { props: { topics: GradeTopics } }) {
  return Response.json(props.topics);
}
