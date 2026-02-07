"use client";

import React, { useContext } from "react";
import Image from "next/image";
import { BookingContext } from "@/context/booking.context";

const MyBookings = () => {
  const { bookings, removeBooking } = useContext(BookingContext);

  if (!bookings || bookings.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <h2 className="text-xl font-semibold text-gray-500">
          You have no bookings yet 🚗
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

      <div className="grid gap-6">
        {bookings.map((service) => (
          <div
            key={service._id}
            className="flex flex-col md:flex-row gap-6 border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            {/* Image */}
            <div className="relative w-full md:w-60 h-40 rounded-xl overflow-hidden">
              <Image
                src={service.img}
                alt={service.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-2">{service.name}</h2>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                <span>⏱ Duration: {service.duration} min</span>
                <span>💰 Price: ৳{service.price}</span>
                <span>
                  📅 Booked: {new Date(service.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* Description (HTML from backend) */}
              <div
                className="text-gray-600 text-sm line-clamp-3"
                dangerouslySetInnerHTML={{
                  __html: service.description,
                }}
              />

              <div className="mt-4">
                <button
                  onClick={() => removeBooking(service._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
