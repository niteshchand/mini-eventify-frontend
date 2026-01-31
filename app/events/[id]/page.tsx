import BookButton from "@/app/components/BookButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function EventDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ IMPORTANT: await params
  const { id } = await params;

  const res = await fetch(`${API_URL}/events/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return <div className="p-6">Event not found</div>;
  }

  const event = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{event.Title}</h1>
      <p>{event.Description}</p>
      <p>{event.Location}</p>
      <p className="font-semibold">₹{event.Price}</p>
      <BookButton eventId={event.ID} />
    </div>
  );
}