export type Messages = Readonly<Record<string, string>>;

// These fields identify routes, brands, form choices and service relationships.
const identifiers = new Set(["key", "service", "services", "href", "slug", "brand", "client", "id", "theme"]);

export function translator(messages: Messages) {
  if (!Object.keys(messages).length) return <T>(value: T) => value;
  const cache = new WeakMap<object, unknown>();

  function localize<T>(value: T): T {
    if (typeof value === "string") {
      return (Object.hasOwn(messages, value) ? messages[value] : value) as T;
    }
    if (!value || typeof value !== "object") return value;
    if (cache.has(value)) return cache.get(value) as T;

    const result = Array.isArray(value)
      ? value.map(localize)
      : Object.fromEntries(Object.entries(value).map(([key, entry]) => {
          const stableChoice = key === "value" && typeof entry === "string" && /^[a-z0-9-]+$/.test(entry);
          return [key, stableChoice || identifiers.has(key) ? entry : localize(entry)];
        }));
    cache.set(value, result);
    return result as T;
  }
  return localize;
}
