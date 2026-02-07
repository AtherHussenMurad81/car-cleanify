"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

const ServicesSearch = () => {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const handleSearch = (e) => {
    e.preventDefault();
    const searchTerms = e.target.search.value;
    const params = new URLSearchParams(searchParams);
    // console.log(params);
    if (searchTerms) {
      params.set("searchTerm", searchTerms);
    } else {
      params.delete("searchTerm");
    }
    router.push(`${pathName}?${params}`);
  };
  return (
    <div>
      <form onSubmit={handleSearch}>
        <div className="my-4 flex item-center justify-center">
          <input
            type="text"
            placeholder="Search Here"
            name="search"
            id=""
            className="py-2 px-2 bg-white text-black rounded shadow w-[200px]"
          />
          <button className="bg-purple-500 px-5 py-2 cursor-pointer">
            search
          </button>
        </div>
      </form>
    </div>
  );
};

export default ServicesSearch;
