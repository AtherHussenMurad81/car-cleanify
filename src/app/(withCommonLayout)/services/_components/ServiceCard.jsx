import Image from "next/image";
import { Clock, Star, Ban } from "lucide-react";
import Link from "next/link";

export default function ServiceCard({ service }) {
  const {
    name,
    description,
    price,
    img,
    isFeatured,
    duration,
    isDeleted,
    _id,
  } = service || {};
  //   if (service.isDeleted) return null;
  // console.log(_id);
  return (
    <div
      className={`relative rounded-2xl border overflow-hidden transition
        ${
          isDeleted
            ? "bg-gray-100 opacity-60 cursor-not-allowed"
            : "bg-white shadow-md hover:shadow-xl"
        }`}
    >
      {/* Deleted Badge */}
      {isDeleted && (
        <span className="absolute top-3 left-3 z-10 bg-gray-600 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
          <Ban size={14} />
          Unavailable
        </span>
      )}

      {/* Featured Badge */}
      {isFeatured && !isDeleted && (
        <span className="absolute top-3 left-3 z-10 bg-purple-600 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
          <Star size={14} />
          Featured
        </span>
      )}

      <div className="relative h-48 w-full">
        <Image src={img} alt={name} fill className="object-cover" />
      </div>

      <div className="p-5 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">{name}</h3>

        <div
          className="text-sm text-gray-600 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <div className="flex items-center justify-between">
          <span className="font-bold text-purple-600">৳{price}</span>

          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Clock size={16} />
            {duration} min
          </div>
        </div>

        <Link
          href={`/services/${_id}`}
          disabled={isDeleted}
          className={`w-full py-2 rounded-lg text-sm font-medium transition
            ${
              isDeleted
                ? "bg-gray-400 text-white"
                : "bg-purple-600 hover:bg-purple-700 text-white"
            }`}
        >
          {isDeleted ? "Unavailable" : "Book Now"}
        </Link>
      </div>
    </div>
  );
}
