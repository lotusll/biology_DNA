
export interface ContentSection {
  id: string;
  title: string;
  shortTitle: string;
  content: string;
  visualType: 'dna' | 'earth' | 'cell' | 'evolution' | 'comparison';
}

export enum VisualType {
  DNA = 'dna',
  EARTH = 'earth',
  CELL = 'cell',
  EVOLUTION = 'evolution',
  COMPARISON = 'comparison'
}
