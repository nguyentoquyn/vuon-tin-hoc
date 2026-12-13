import Game, { type GamePageProps } from "./Game.tsx";
import { IslandMap } from "./GameIslands.tsx";

export default function GameIslandsPage(props: GamePageProps) {
  return <Game {...props} initialView="islands" initialScreen={IslandMap} />;
}
