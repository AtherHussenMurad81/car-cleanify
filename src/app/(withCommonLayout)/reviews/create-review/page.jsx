"use client";

import { createReviews } from "@/services/reviews.service";
import { Star } from "lucide-react";
import React, { useState } from "react";
import Rating from "react-rating";
import loading from "../loading";

const CreateReviewPage = () => {
  const [rating, setRating] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const comment = e.target.comment.value;
    const reviewData = { name, rating: rating, comment };
    console.log("Review submitted", reviewData);

    const res = await createReviews(reviewData);

    if (res?.message) {
      alert(res.message || "Review submitted successfully!");
      e.target.reset();
      setRating(0);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Enter your name"
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Rating
          </label>

          <div className="flex items-center gap-3">
            <Rating
              initialRating={rating}
              onChange={(value) => setRating(value)}
              emptySymbol={
                <Star className="w-6 h-6 text-gray-300 cursor-pointer transition hover:scale-110" />
              }
              fullSymbol={
                <Star className="w-6 h-6 text-purple-500 fill-purple-500 cursor-pointer transition hover:scale-110" />
              }
            />
            <span className="text-sm text-gray-500">
              {rating ? `${rating} / 5` : "No rating"}
            </span>
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Review
          </label>
          <textarea
            name="comment"
            rows={5}
            required
            placeholder="Write your review..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none transition resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-medium transition disabled:opacity-60"
        >
          {loading ? "Submit" : "Submitting..."}
        </button>
      </form>
    </div>
  );
};

export default CreateReviewPage;
