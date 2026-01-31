const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchEvents() {
  const res = await fetch(`${API_URL}/events`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch events");
  }

  return res.json();
}
