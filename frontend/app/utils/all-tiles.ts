import { Tile } from "../types";

const allTiles: Tile[] = [
  // A - 9 tiles
  { letter: 'A', value: 1, id: 'A1' },
  { letter: 'A', value: 1, id: 'A2' },
  { letter: 'A', value: 1, id: 'A3' },
  { letter: 'A', value: 1, id: 'A4' },
  { letter: 'A', value: 1, id: 'A5' },
  { letter: 'A', value: 1, id: 'A6' },
  { letter: 'A', value: 1, id: 'A7' },
  { letter: 'A', value: 1, id: 'A8' },
  { letter: 'A', value: 1, id: 'A9' },

  // B - 2 tiles
  { letter: 'B', value: 3, id: 'B1' },
  { letter: 'B', value: 3, id: 'B2' },

  // C - 2 tiles
  { letter: 'C', value: 3, id: 'C1' },
  { letter: 'C', value: 3, id: 'C2' },

  // D - 4 tiles
  { letter: 'D', value: 2, id: 'D1' },
  { letter: 'D', value: 2, id: 'D2' },
  { letter: 'D', value: 2, id: 'D3' },
  { letter: 'D', value: 2, id: 'D4' },

  // E - 12 tiles
  { letter: 'E', value: 1, id: 'E1' },
  { letter: 'E', value: 1, id: 'E2' },
  { letter: 'E', value: 1, id: 'E3' },
  { letter: 'E', value: 1, id: 'E4' },
  { letter: 'E', value: 1, id: 'E5' },
  { letter: 'E', value: 1, id: 'E6' },
  { letter: 'E', value: 1, id: 'E7' },
  { letter: 'E', value: 1, id: 'E8' },
  { letter: 'E', value: 1, id: 'E9' },
  { letter: 'E', value: 1, id: 'E10' },
  { letter: 'E', value: 1, id: 'E11' },
  { letter: 'E', value: 1, id: 'E12' },

  // F - 2 tiles
  { letter: 'F', value: 4, id: 'F1' },
  { letter: 'F', value: 4, id: 'F2' },

  // G - 3 tiles
  { letter: 'G', value: 2, id: 'G1' },
  { letter: 'G', value: 2, id: 'G2' },
  { letter: 'G', value: 2, id: 'G3' },

  // H - 2 tiles
  { letter: 'H', value: 4, id: 'H1' },
  { letter: 'H', value: 4, id: 'H2' },

  // I - 9 tiles
  { letter: 'I', value: 1, id: 'I1' },
  { letter: 'I', value: 1, id: 'I2' },
  { letter: 'I', value: 1, id: 'I3' },
  { letter: 'I', value: 1, id: 'I4' },
  { letter: 'I', value: 1, id: 'I5' },
  { letter: 'I', value: 1, id: 'I6' },
  { letter: 'I', value: 1, id: 'I7' },
  { letter: 'I', value: 1, id: 'I8' },
  { letter: 'I', value: 1, id: 'I9' },

  // J - 1 tile
  { letter: 'J', value: 8, id: 'J1' },

  // K - 1 tile
  { letter: 'K', value: 5, id: 'K1' },

  // L - 4 tiles
  { letter: 'L', value: 1, id: 'L1' },
  { letter: 'L', value: 1, id: 'L2' },
  { letter: 'L', value: 1, id: 'L3' },
  { letter: 'L', value: 1, id: 'L4' },

  // M - 2 tiles
  { letter: 'M', value: 3, id: 'M1' },
  { letter: 'M', value: 3, id: 'M2' },

  // N - 6 tiles
  { letter: 'N', value: 1, id: 'N1' },
  { letter: 'N', value: 1, id: 'N2' },
  { letter: 'N', value: 1, id: 'N3' },
  { letter: 'N', value: 1, id: 'N4' },
  { letter: 'N', value: 1, id: 'N5' },
  { letter: 'N', value: 1, id: 'N6' },

  // O - 8 tiles
  { letter: 'O', value: 1, id: 'O1' },
  { letter: 'O', value: 1, id: 'O2' },
  { letter: 'O', value: 1, id: 'O3' },
  { letter: 'O', value: 1, id: 'O4' },
  { letter: 'O', value: 1, id: 'O5' },
  { letter: 'O', value: 1, id: 'O6' },
  { letter: 'O', value: 1, id: 'O7' },
  { letter: 'O', value: 1, id: 'O8' },

  // P - 2 tiles
  { letter: 'P', value: 3, id: 'P1' },
  { letter: 'P', value: 3, id: 'P2' },

  // Q - 1 tile
  { letter: 'Q', value: 10, id: 'Q1' },

  // R - 6 tiles
  { letter: 'R', value: 1, id: 'R1' },
  { letter: 'R', value: 1, id: 'R2' },
  { letter: 'R', value: 1, id: 'R3' },
  { letter: 'R', value: 1, id: 'R4' },
  { letter: 'R', value: 1, id: 'R5' },
  { letter: 'R', value: 1, id: 'R6' },

  // S - 4 tiles
  { letter: 'S', value: 1, id: 'S1' },
  { letter: 'S', value: 1, id: 'S2' },
  { letter: 'S', value: 1, id: 'S3' },
  { letter: 'S', value: 1, id: 'S4' },

  // T - 6 tiles
  { letter: 'T', value: 1, id: 'T1' },
  { letter: 'T', value: 1, id: 'T2' },
  { letter: 'T', value: 1, id: 'T3' },
  { letter: 'T', value: 1, id: 'T4' },
  { letter: 'T', value: 1, id: 'T5' },
  { letter: 'T', value: 1, id: 'T6' },

  // U - 4 tiles
  { letter: 'U', value: 1, id: 'U1' },
  { letter: 'U', value: 1, id: 'U2' },
  { letter: 'U', value: 1, id: 'U3' },
  { letter: 'U', value: 1, id: 'U4' },

  // V - 2 tiles
  { letter: 'V', value: 4, id: 'V1' },
  { letter: 'V', value: 4, id: 'V2' },

  // W - 2 tiles
  { letter: 'W', value: 4, id: 'W1' },
  { letter: 'W', value: 4, id: 'W2' },

  // X - 1 tile
  { letter: 'X', value: 8, id: 'X1' },

  // Y - 2 tiles
  { letter: 'Y', value: 4, id: 'Y1' },
  { letter: 'Y', value: 4, id: 'Y2' },

  // Z - 1 tile
  { letter: 'Z', value: 10, id: 'Z1' },

  // Blank - 2 tiles
  { letter: '', value: 0, id: 'BLANK1' },
  { letter: '', value: 0, id: 'BLANK2' },
]

export default allTiles