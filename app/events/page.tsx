import { fetchEvents } from "@/lib/api";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Events",
  description:
    "Browse all upcoming events including conferences, workshops, and meetups.",
};

export default async function EventsPage() {
  const events = await fetchEvents();

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {events
      .filter((event:any)=> (event.Title !=="" ))
      .map((event: any) => (
        
        <div
          key={event.ID}
          className="border rounded-xl p-4 shadow hover:shadow-lg transition"
        >
          <Image
  src={event.ImageURL || "/event-placeholder.png"}
  alt={event.Title}
  width={400}
  height={250}
  className="rounded-lg object-cover w-full h-[180px]"
  priority={false}
/>

          <h2 className="text-lg sm:text-xl font-semibold">
            {event.Title}
          </h2>

          <p className="text-sm text-gray-500">
            📍 {event.Location}
          </p>

          <p className="font-semibold mt-1">
            ₹{event.Price}
          </p>

          {/* 👇 THIS IS THE IMPORTANT PART */}
          <Link href={`/events/${event.ID}`}>
            <button className="mt-3 w-full py-2 bg-black text-white rounded-lg">
              View Details
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}




// "use client";
// import { useState,useEffect  } from "react";
// import { events } from "./data";
// import EventCard from "../components/EventCard";
// import EventSkeleton from "../components/EventSkeleton";

// export default function EventsPage() {
//   const [category, setCategory] = useState("All");
// const [location, setLocation] = useState("All");
// const [sort, setSort] = useState("date");
// const [search, setSearch] = useState("");
// const [debouncedSearch, setDebouncedSearch] = useState("");
// const [loading, setLoading] = useState(true);
// const [error, setError] = useState<string | null>(null);

// const EVENTS_PER_PAGE = 3;

// const [currentPage, setCurrentPage] = useState(1);
// useEffect(() => {
//   setCurrentPage(1);
// }, [category, location, sort,debouncedSearch]);
// useEffect(() => {
//   setLoading(true);

//   const timer = setTimeout(() => {
//     setLoading(false);
//     setError(null); // later replace with real error handling
//   }, 800); // simulate network delay

//   return () => clearTimeout(timer);
// }, []);

// useEffect(() => {
//   const timer = setTimeout(() => {
//     setDebouncedSearch(search);
//   }, 400); // 400ms debounce

//   return () => clearTimeout(timer);
// }, [search]);

// const filteredEvents = events
//   .filter((event) => {
//     const matchesSearch = event.title
//       .toLowerCase()
//       .includes(debouncedSearch.toLowerCase());

//     const matchesCategory =
//       category === "All" || event.category === category;

//     const matchesLocation =
//       location === "All" || event.location === location;

//     return matchesSearch && matchesCategory && matchesLocation;
//   })
//   .sort((a, b) => {
//     if (sort === "price") {
//       return a.price - b.price;
//     }
//     return (
//       new Date(a.dateValue).getTime() -
//       new Date(b.dateValue).getTime()
//     );
//   });

// const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE);

// const paginatedEvents = filteredEvents.slice(
//   (currentPage - 1) * EVENTS_PER_PAGE,
//   currentPage * EVENTS_PER_PAGE
// );
//   if (error) {
//     return (
//       <div className="text-center py-20 text-red-600">
//         <h2 className="text-2xl font-semibold mb-2">
//           Something went wrong
//         </h2>
//         <p>Please try again later.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-16">
//       <h1 className="text-4xl font-bold mb-10 text-center">
//         All Events
//       </h1>
//       <input
//   type="text"
//   placeholder="Search events..."
//   value={search}
//   onChange={(e) => setSearch(e.target.value)}
//   className="w-full sm:w-80 border p-2 rounded mb-6"
// />

//   <div className="flex flex-wrap gap-4 mb-8">
//   <select
//     value={category}
//     onChange={(e) => setCategory(e.target.value)}
//     className="border p-2 rounded"
//   >
//     <option value="All">All Categories</option>
//     <option value="Tech">Tech</option>
//     <option value="Music">Music</option>
//     <option value="Business">Business</option>
//     <option value="Design">Design</option>
//   </select>

//   <select
//     value={location}
//     onChange={(e) => setLocation(e.target.value)}
//     className="border p-2 rounded"
//   >
//     <option value="All">All Locations</option>
//     <option value="Bangalore">Bangalore</option>
//     <option value="Mumbai">Mumbai</option>
//     <option value="Delhi">Delhi</option>
//     <option value="Pune">Pune</option>
//   </select>

//   <select
//     value={sort}
//     onChange={(e) => setSort(e.target.value)}
//     className="border p-2 rounded"
//   >
//     <option value="date">Sort by Date</option>
//     <option value="price">Sort by Price</option>
//   </select>
// </div>
// {!loading && filteredEvents.length === 0 && (
//   <div className="text-center py-16 text-gray-500">
//     <p className="text-lg font-medium">No events found</p>
//     <p className="text-sm">Try adjusting your search or filters</p>
//   </div>
// )}

//     {loading ? (
//   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//     {Array.from({ length: 3 }).map((_, i) => (
//       <EventSkeleton key={i} />
//     ))}
//   </div>
// ) : (
//   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//     {paginatedEvents.map((event) => (
//       <EventCard key={event.id} {...event} />
//     ))}
//   </div>
// )}
// <div className="flex justify-center items-center gap-4 mt-10">
//   <button
//     onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
//     disabled={currentPage === 1}
//     className="px-4 py-2 border rounded disabled:opacity-50"
//   >
//     Previous
//   </button>

//   <span className="text-sm text-gray-600">
//     Page {currentPage} of {totalPages}
//   </span>

//   <button
//     onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
//     disabled={currentPage === totalPages}
//     className="px-4 py-2 border rounded disabled:opacity-50"
//   >
//     Next
//   </button>
// </div>


//     </div>
//   );
// }
