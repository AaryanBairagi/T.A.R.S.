export async function uploadDocument(file: File, token: string | null) {
  const form = new FormData();
  form.append("file", file);

  const response = await fetch("/api/documents", {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: form,
  });

  if (!response.ok) {
    throw new Error(`Upload failed (HTTP ${response.status})`);
  }

  return response.json() as Promise<{ filename: string; size_bytes: number }>;
}
