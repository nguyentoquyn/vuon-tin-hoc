import {searchGames} from "../lib/searchGames";
import { resources } from "../lib/resources";
import { indexCatalog } from "../lib/catalogFilters";

export async function GET() {
  const rows = indexCatalog(await resources()).map(({ item, terms }) => [
    item.url, item.title, item.kind, item.grades.join(", "), terms,
  ]);
  return Response.json([...rows,...searchGames]);
}
