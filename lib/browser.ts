export function listCookies() {
  if (!document.cookie) return [];
  return document.cookie.split("; ").map((c) => {
    const i = c.indexOf("=");
    return { name: c.slice(0, i), value: c.slice(i + 1) };
  });
}

export function clearCookies() {
  const names = listCookies().map((c) => c.name);
  const host = location.hostname;
  for (const n of names)
    for (const d of ["", `; domain=${host}`, `; domain=.${host}`])
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
  return names.length;
}

export function listStorage() {
  const out: { key: string; value: string }[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)!;
    out.push({ key, value: localStorage.getItem(key) ?? "" });
  }
  return out;
}

export function clearStorage() {
  const n = localStorage.length;
  localStorage.clear();
  return n;
}
