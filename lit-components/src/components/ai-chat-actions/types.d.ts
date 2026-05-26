export type MessageActionType = string;

export interface MessageAction {
  label: string;
  type: MessageActionType;
  [key: string]: unknown;
}