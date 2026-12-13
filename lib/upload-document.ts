const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export async function uploadDocument(file: File) {
  const form = new FormData();
  form.append("file", file);

  const response = await fetch(`${apiUrl}/documents`, {
    method: "POST",
    body: form,
  });

  if (!response.ok) {
    throw new Error(`Upload failed (HTTP ${response.status})`);
  }

  return response.json();
}