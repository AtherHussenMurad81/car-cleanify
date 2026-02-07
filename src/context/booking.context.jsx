"use client";
import React, { createContext, useState } from "react";

export const BookingContext = createContext(null);

const BookingContextProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  const addBooking = (booking) => setBookings([...bookings, booking]);

  const removeBooking = (id) => {
    setBookings(bookings.filter((b) => b._id != id));
  };
  // console.log("bookings found", bookings);
  const value = {
    bookings,
    setBookings,
    addBooking,
    removeBooking,
  };
  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
};

export default BookingContextProvider;
