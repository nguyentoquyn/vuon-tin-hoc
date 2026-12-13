import type { APIRoute, GetStaticPaths } from "astro";
import { getGame } from "../../../lib/game/catalog.ts";
import { BANDS, type Band } from "../../../lib/game/model.ts";

export const getStaticPaths: GetStaticPaths = () => BANDS.map((band) => ({ params: { band } }));

export const GET: APIRoute = async ({ params }) => {
  const { packs } = await getGame();
  return new Response(JSON.stringify(packs[params.band as Band]), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
