// localStorage может быть недоступен (приватный режим, переполнение)
export function load<T>(key: string): T | null {
  try {
    const item = JSON.parse(localStorage.getItem(key) ?? "null");
    return item && item.expires > Date.now() ? (item.value as T) : null;
  } catch {
    return null;
  }
}

export function save<T>(key: string, value: T, ttl = 3600000) {
  try {
    localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + ttl }));
  } catch {
    /* кэш необязателен */
  }
}
