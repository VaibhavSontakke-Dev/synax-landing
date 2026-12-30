/**
 * What clients have said, shown on the Manufacturing ERP page. Add ONLY real words from a real client who has agreed to
 * be named. While this list is empty, only the client logos are shown.
 */
export type ClientQuote = { quote: string; name: string; role: string; company: string };

export const CLIENT_QUOTES: ClientQuote[] = [];
