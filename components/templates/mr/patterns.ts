type Pattern = [match: RegExp, write: (...parts: string[]) => string];

/** A word list that also translates messages with changing numbers in them, such as "The shares add up to 95%." */
export function withPatterns(words: Record<string, string>, patterns: Pattern[]): Record<string, string> {
  return new Proxy(words, {
    get(list, key) {
      if (typeof key !== "string" || key in list) return Reflect.get(list, key);
      for (const [match, write] of patterns) {
        const found = key.match(match);
        if (found) return write(...found.slice(1));
      }
      return undefined;
    },
  });
}
