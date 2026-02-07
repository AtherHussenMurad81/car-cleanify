import Image from "next/image";
import Link from "next/link";
import React from "react";
// import
const DashboardSidebar = () => {
  return (
    <div className="w-[200px] bg-purple-500 h-screen px-4 py-4 fixed top-0 left-0">
      <div className="flex items-center justify-center gap-5">
        {/* <h2 className="text-xl hover:animate-pulse cursor-pointer">
          Car <span className="text-green-300">Cleanify</span>
        </h2> */}
        <Link href={"/"}>
          <Image
            src="https://car-cleanify.vercel.app/assets/logo-BpOrj-RN.png"
            width={60}
            height={60}
            className="w-[60px] h-[60px]"
            alt="logo"
          />
        </Link>
      </div>
      <div className="flex flex-col gap-2 mt-7">
        <Link href={"/dashboard/profile"}>Profile</Link>
        <Link href={"/dashboard/my-bookings"}>My Booking</Link>
      </div>
    </div>
  );
};

export default DashboardSidebar;
