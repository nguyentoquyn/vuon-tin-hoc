import type { ResourceCard } from "./resourceContract.ts";

// Plain tuples avoid the repeated keys and per-property type tags of island props.
export function packCatalog(items: ResourceCard[]) {
  const topics = [...new Set(items.map(item => item.topic))].sort((a,b) => a.localeCompare(b, "vi"));
  const topicIds = new Map(topics.map((topic, id) => [topic, id]));
  const cards = items.map(item => [
    item.url, item.title, item.kind, item.grades, topicIds.get(item.topic)!,
    item.summary, item.keywords, item.contest ? 1 : 0,
  ] as const);
  return JSON.stringify({ topics, cards }).replaceAll("<", "\\u003c");
}

export function unpackCatalog(text: string) {
  const { topics, cards }: {
    topics: string[];
    cards: [string, string, ResourceCard["kind"], number[], number, string, string[], number][];
  } = JSON.parse(text);
  const items = cards.map<ResourceCard>(([url,title,kind,grades,topic,summary,keywords,contest]) => ({
    url, title, kind, grades, topic: topics[topic], summary, keywords,
    ...(contest && { contest: true as const }),
  }));
  return { topics, items };
}
