export const fmt = (s?: string | null) => (s ? new Date(s).toLocaleString() : "—");
