export type TopicStatus = 'none' | 'learning' | 'done' | 'skip';

export interface KeyPoint {
  term: string;
  detail: string;
}

export interface FormulaItem {
  label: string;
  expression: string;
  note?: string;
}

export interface ComparisonTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface StudyResource {
  kind: 'TP' | 'RFC' | 'Libro' | 'Docs';
  title: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicNode {
  id: string;
  title: string;
  shortLabel?: string;
  ramaId: string;
  ramaTitle: string;
  unidadLabel: string;
  bloqueId: 'bloque-1' | 'bloque-2' | 'bloque-3';
  summary: string;
  keyPoints: KeyPoint[];
  formulas?: FormulaItem[];
  comparison?: ComparisonTable;
  example?: {
    title: string;
    content: string;
    isCode?: boolean;
  };
  examTip: string;
  resources: StudyResource[];
  quiz: QuizQuestion[];
}

export type BranchItem =
  | {
      type: 'node';
      node: TopicNode;
    }
  | {
      type: 'group';
      id: string;
      title: string;
      layout?: 'grid' | 'stack';
      children: TopicNode[];
    };

export interface RamaSection {
  id: string;
  number: number;
  title: string;
  unidadLabel: string;
  bloqueId: 'bloque-1' | 'bloque-2' | 'bloque-3';
  centerNode: TopicNode;
  left: BranchItem[];
  right: BranchItem[];
}

export interface StudyBlock {
  id: 'bloque-1' | 'bloque-2' | 'bloque-3';
  title: string;
  subtitle: string;
  ramasLabel: string;
  accentColor: string;
}
