import { BoardCell, CenterStar, DoubleLetter, DoubleWord, ExtractedWord, NormalLetter, TripleLetter, TripleWord } from "../types";

function fileCellType(row: number, col: number): BoardCell['type'] {
    const position = `${col},${row}`;
    if (TripleWord.positions.includes(position)) {
        return TripleWord;
    } else if (DoubleWord.positions.includes(position)) {
        return DoubleWord;
    } else if (DoubleLetter.positions.includes(position)) {
        return DoubleLetter;
    } else if (TripleLetter.positions.includes(position)) {
        return TripleLetter;
    } else if (CenterStar.centerStar.includes(position)) {
        return CenterStar;
    } else {
        return NormalLetter;
    }
}

export function calculateScore(extractedWord: ExtractedWord): number {
    let score = 0;
    let wordMultiplier = 1;
    for (const extractedTile of extractedWord.tiles) {
        if (extractedTile.isNew) {
            switch (fileCellType(extractedTile.row, extractedTile.col)) {
                case DoubleLetter:
                    score += extractedTile.tile.value * DoubleLetter.multiplier;
                    break;
                case TripleLetter:
                    score += extractedTile.tile.value * TripleLetter.multiplier;
                    break;
                case DoubleWord:
                    wordMultiplier *= DoubleWord.multiplier;
                    score += extractedTile.tile.value;
                    break;
                case TripleWord:
                    wordMultiplier *= TripleWord.multiplier;
                    score += extractedTile.tile.value;
                    break;
                case CenterStar:
                    wordMultiplier *= CenterStar.multiplier;
                    score += extractedTile.tile.value;
                    break;
                case NormalLetter:
                    score += extractedTile.tile.value;
                    break;
            }
        } else {
            score += extractedTile.tile.value;
        }
    }
    score *= wordMultiplier;
    //console.log(`Calculated score for word "${extractedWord.word}":`, score);
    return score;
}