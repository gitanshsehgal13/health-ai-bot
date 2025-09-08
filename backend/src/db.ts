import type { Conversation } from "./types";

const conversations: Record<string, Conversation> = {};

export function saveConversation(conv: Conversation) {
  conversations[conv.id] = conv;
}

export function getConversation(id: string): Conversation | null {
  return conversations[id] || null;
}
