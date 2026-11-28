/** NAR mark, applied when the word appears in text we print. */
export function withRealtorMark(text: string): string {
  return text.replace(/realtors?(?!®)/gi, (word) =>
    word.toLowerCase() === "realtors" ? "REALTORS®" : "REALTOR®",
  );
}
