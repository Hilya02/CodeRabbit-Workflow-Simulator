
export interface CodeSnippet {
  title: string;
  language: string;
  code: string;
  highlightedLines?: number[];
  inlineComment?: {
    line: number;
    comment: string;
  };
}

export interface Feedback {
  type: 'summary' | 'inline' | 'ide';
  author: {
    name: string;
    avatar: 'coderabbit';
  };
  content: string;
}

export interface Step {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  codeBlocks?: CodeSnippet[];
  feedback?: Feedback[];
}
