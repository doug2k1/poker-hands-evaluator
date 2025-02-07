type RankNames =
  | 'No Rank'
  | 'High Card'
  | 'Pair'
  | 'Two Pair'
  | 'Three of a Kind'
  | 'Full House'
  | 'Four of a Kind'

export interface Rank {
  name: RankNames
  mainRank: number
  secondaryRank: number
}
