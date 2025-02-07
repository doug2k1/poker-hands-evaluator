import { Card } from './card'
import { Rank } from './rank'

export interface Hand {
  name: string
  cards: Card[]
  rank: Rank | null
}
