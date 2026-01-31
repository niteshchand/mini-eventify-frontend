import Image from "next/image";
type Props = {
  ID: string;
  Title: string;
  Date: string;
  Location: string;
  Price: number;
};
function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function EventCard({
  ID,
  Title,
  Date,
  Location,
  Price,
}: Props) {
  
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      
      {/* Image placeholder */}
      
      <div className="h-36 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
        {/* Event Image */}
                <Image
          src={"/event-placeholder.png"}
          alt={Title}
          width={400}
          height={250}
          className="rounded-lg object-cover w-full h-[180px]"
          priority={false}
        />
        
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
          {Title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {formatDate(Date)}
        </p>

        <p className="text-sm text-gray-600">
          {Location}
        </p>

        <div className="mt-4 flex justify-between items-center">
          <span className="font-semibold text-indigo-600">
            {Price === 0 ? "Free" : `₹${Price}`}
          </span>

          <a
            href={`/events/${ID}`}
            aria-label={`View details for ${Title}`}
  className="text-sm text-indigo-600 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"

          >
            View →
          </a>
        </div>
      </div>
    </div>
  );
}
