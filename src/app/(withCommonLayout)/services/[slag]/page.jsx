import Image from "next/image";
import { Clock, Star, BadgeDollarSign } from "lucide-react";
import BookingBtn from "../_components/BookingBtn";

const getSingleService = async (id) => {
  const res = await fetch(
    `https://car-washing-system-cleanify-server.vercel.app/api/v1/services/${id}`,
    { cache: "no-store" },
  );

  if (!res.ok) return null;

  return res.json();
};

const ServiceDetailsPage = async ({ params }) => {
  const { slag } = await params;

  const serviceRes = await getSingleService(slag);
  const service = serviceRes?.data;

  if (!service) {
    return <div className="text-center py-20 text-2xl">Service not found!</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image - Improved Logic */}
        <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-lg bg-gray-100">
          {service?.img ? (
            <Image
              src={service.img}
              alt={service?.name || "Service image"}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No Image Available
            </div>
          )}

          {service?.isFeatured && (
            <span className="absolute top-4 left-4 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Star size={16} /> Featured
            </span>
          )}
        </div>

        {/* Info */}

        <div className="space-y-6">
          <h1 className="text-4xl font-bold ">{service?.name}</h1>

          <div className="flex items-center gap-6">
            <p className="flex items-center gap-2 text-lg font-semibold text-green-600">
              <BadgeDollarSign /> ৳ {service?.price}
            </p>
            <p className="flex items-center gap-2 text-gray-600">
              <Clock size={18} /> {service?.duration} mins
            </p>
          </div>

          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: service?.description }}
          />

          <BookingBtn service={service} />
        </div>
      </div>

      {/* ... rest of your extra info sections ... */}
    </div>
  );
};

export default ServiceDetailsPage;
