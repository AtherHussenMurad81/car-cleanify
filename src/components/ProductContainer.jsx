import ServiceCard from "@/app/(withCommonLayout)/services/_components/ServiceCard";
import { getAllServices } from "@/services/service.service";
import React from "react";

const ProductContainer = async ({ getParams }) => {
  //   const getParams = await searchParams;
  const servicesRes = await getAllServices({ ...getParams });
  const services = servicesRes?.data || [];
  // console.log(getParams);
  const total = servicesRes?.meta?.total || 0;
  return (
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
  );
};

export default ProductContainer;
