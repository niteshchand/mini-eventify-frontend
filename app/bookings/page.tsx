import AuthGuard from "../components/AuthGuard";
export default function BookingsPage() {
  return (
    <AuthGuard>
      <div className="p-6">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        {/* bookings list here */}
      </div>
    </AuthGuard>
  );
}
