export type ResultContentType = 'image' | 'text' | 'table';

export interface ResultContentItem {
  id: string;
  type: ResultContentType;
  title: string;
  data: string;
}

export interface ChatResultData {
  resultId: string;
  title: string;
  summary: string;
  contents: ResultContentItem[];
}

export interface ResultPanelState {
  open: boolean;
  loading: boolean;
  error: string;
  data: ChatResultData | null;
}