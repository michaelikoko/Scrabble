import { Tile } from "../types";

export default function shuffleAndDrawTiles(
  tileBag: Tile[],
  count: number
): { drawnTiles: Tile[]; remainingTileBag: Tile[] } {
  const shuffledTileBag = tileBag.sort(() => 0.5 - Math.random())
  const drawnTiles = shuffledTileBag.slice(0, count)
  const remainingTileBag = shuffledTileBag.slice(count)
  return { drawnTiles, remainingTileBag }
}