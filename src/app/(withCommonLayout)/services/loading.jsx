import Container from "@/components/shared/Container";
import React from "react";

const Loading = () => {
  return (
    <Container>
      <div className="p-4">
        <h2 className="border rounded-xl p-4 space-y-4 text-gray-300 text-center animate-pulse text-3xl font-bold mb-3">
          Service Page
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* here also uses spreed oparator like {
        
        [...Array(10)]?.map((_, ind)=>{
            return under this code})
        
        } */}
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="border rounded-xl p-4 space-y-4 animate-pulse"
            >
              {/* Image Skeleton */}
              <div className="h-40 bg-gray-300 rounded-lg" />

              {/* Title Skeleton */}
              <div className="h-6 bg-gray-300 rounded w-3/4" />

              {/* Description Skeleton */}
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded w-full" />
                <div className="h-4 bg-gray-300 rounded w-5/6" />
              </div>

              {/* Button Skeleton */}
              <div className="h-10 bg-gray-300 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default Loading;
