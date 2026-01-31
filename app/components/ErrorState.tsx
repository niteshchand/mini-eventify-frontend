export default function ErrorState({ message }: { message: string }) {
  return (
    <div className="text-center py-20 text-red-600">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p>{message}</p>
    </div>
  );
}
