import React, { Suspense } from "react";
import ServiceCard from "./_components/ServiceCard";
import Container from "@/components/shared/Container";
import ServicesSearch from "./_components/ServicesSearch";
import { getAllServices } from "@/services/service.service";
import ProductContainer from "@/components/ProductContainer";

const ServicesPage = async ({ searchParams }) => {
  const getParams = await searchParams;
  // const servicesRes = await getAllServices({ ...getParams });
  // const services = servicesRes?.data || [];
  // console.log(getParams);
  // const total = servicesRes?.meta?.total || 0;
  const suspenseKey = JSON.stringify(getParams);
  return (
    <Container>
      <div>
        {/* <h2 className="text-center text-5xl py-5">Total Services {total}</h2> */}
        {/* search */}
        <ServicesSearch />
        <Suspense key={suspenseKey} fallback={<div>Loading.....</div>}>
          {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {total === 0 ? (
              <div className="col-span-full text-center text-gray-500 text-lg">
                No data found 😕
              </div>
            ) : (
              services.map((service) => (
                <ServiceCard service={service} key={service._id} />
              ))
            )}
          </div> */}
          <ProductContainer getParams={getParams}></ProductContainer>
        </Suspense>
      </div>
    </Container>
  );
};

export default ServicesPage;
