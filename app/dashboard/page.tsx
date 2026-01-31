"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Booking = {
  ID: number;
  EventID: number;
  CreatedAt: string;
  Event?: {
    title: string;
    date: string;
    location: string;
  };
};

export default function DashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => setBookings(data))
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return <p className="text-center mt-10">Loading bookings...</p>;
  }
const cancelBooking = async (id: number) => {
  const token = localStorage.getItem("token");

  await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/bookings/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  setBookings(bookings.filter((b) => b.ID !== id));
};

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.ID}
              className="border rounded p-4 flex justify-between"
            >
              <div>
                <p className="font-semibold">
                  Event ID: {booking.EventID}
                </p>
                <p className="text-sm text-gray-600">
                  Booked on:{" "}
                  {new Date(booking.CreatedAt).toLocaleDateString()}
                </p>
              </div>
              <button
  onClick={() => cancelBooking(booking.ID)}
  className="text-red-600 text-sm"
>
  Cancel
</button>

            </div>
            
          ))}
          
        </div>
      )}
    </div>
  );
}
