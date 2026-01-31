import EventCard from "./EventCard";
import { fetchEvents } from "@/lib/api";
// const events = [
//   {
//     title: "Tech Conference 2026",
//     date: "March 15, 2026",
//     location: "Bangalore",
//     price: "₹999",
//   },
//   {
//     title: "Music Fest Night",
//     date: "April 10, 2026",
//     location: "Mumbai",
//     price: "₹1,499",
//   },
//   {
//     title: "Startup Meetup",
//     date: "May 2, 2026",
//     location: "Delhi",
//     price: "Free",
//   },
//   {
//     title: "Design Workshop",
//     date: "May 20, 2026",
//     location: "Pune",
//     price: "₹499",
//   },
// ];
const events = await fetchEvents();

export default function FeaturedEvents() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Featured Events
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {events.filter((event:any)=> (event.Title !=="" ))
      .map((event: any) => (
          <EventCard key={event.ID}  {...event} />
        ))}
      </div>
    </section>
  );
}
