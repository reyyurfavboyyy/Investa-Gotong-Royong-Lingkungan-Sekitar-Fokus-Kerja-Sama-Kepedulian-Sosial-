const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function saveReflectionNote(note) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);

    const res = await fetch(`${API_BASE}/api/reflections`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return { savedToServer: false, note };
    }
    const data = await res.json();
    return { savedToServer: true, note: data.reflection ?? note };
  } catch {
    // Fallback lokal jika server Express tidak dijalankan
    return { savedToServer: false, note };
  }
}
