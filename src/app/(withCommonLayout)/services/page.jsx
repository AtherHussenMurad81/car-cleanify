import React from "react";
import ServiceCard from "./_components/ServiceCard";
import Container from "@/components/shared/Container";
import ServicesSearch from "./_components/ServicesSearch";

const getAllServices = async (searchParams) => {
  const getParams = new URLSearchParams(searchParams).toString();

  const res = await fetch(
    `https://car-washing-system-cleanify-server.vercel.app/api/v1/services?${getParams}`,
    { cache: "no-store" },
  );

  // await new Promise((resolve) => setTimeout(resolve, 1000));

  const data = await res.json();
  // console.log(data);
  return data; // 🔥 full response
};

const ServicesPage = async ({ searchParams }) => {
  const getParams = await searchParams;
  const servicesRes = await getAllServices({ ...getParams });
  const services = servicesRes?.data || [];
  // console.log(getParams);
  const total = servicesRes?.meta?.total || 0;

  return (
    <Container>
      <div>
        <h2 className="text-center text-5xl py-5">Total Services {total}</h2>
        {/* search */}
        <ServicesSearch />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {total === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-lg">
              No data found 😕
            </div>
          ) : (
            services.map((service) => (
              <ServiceCard service={service} key={service._id} />
            ))
          )}
        </div>
      </div>
    </Container>
  );
};

export default ServicesPage;
