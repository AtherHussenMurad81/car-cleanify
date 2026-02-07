"use client";
import { BookingContext } from "@/context/booking.context";
import React, { useContext } from "react";

const BookingBtn = ({ service }) => {
  const {
    bookings = [],
    addBooking,
    removeBooking,
  } = useContext(BookingContext);

  const isAlreadyBooking = bookings.find((b) => b?._id === service?._id);
  // console.log({ bookings, isAlreadyBooking });
  return (
    <button
      className={`w-full rounded-xl py-3 text-sm font-semibold transition ${
        service?.isDeleted
          ? "cursor-not-allowed bg-gray-300 text-gray-600"
          : "bg-black text-white hover:bg-gray-900"
      }`}
      onClick={() =>
        isAlreadyBooking ? removeBooking(service?._id) : addBooking(service)
      }
      disabled={service?.isDeleted}
    >
      {isAlreadyBooking ? "Unbook This Service" : "Book This Service"}
    </button>
  );
};

export default BookingBtn;
