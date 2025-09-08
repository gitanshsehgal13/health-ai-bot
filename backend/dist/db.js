const conversations = {};
export function saveConversation(conv) {
    conversations[conv.id] = conv;
}
export function getConversation(id) {
    return conversations[id] || null;
}
