"use client";

import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function BookButton({ eventId }: { eventId: number }) {
  const router = useRouter();

  const handleBooking = async () => {
    // ✅ Single auth check
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ event_id: eventId }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Booking failed");
        return;
      }

      alert("Booking successful!");
      router.push("/dashboard"); // ✅ better UX
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <button
      onClick={handleBooking}
            aria-label="Book this event"
  className="mt-4 px-4 py-2 bg-black text-white rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"

    >
      Book Event
    </button>
  );
}
