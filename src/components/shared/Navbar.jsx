"use client";
import Image from "next/image";
import Link from "next/link";
import React, { use } from "react";
import Container from "./Container";
import { UserContext } from "@/context/user.context";

const Navbar = () => {
  const { user } = use(UserContext);
  // console.log(user);
  return (
    <div className="bg-purple-600">
      <Container>
        <div
          className="  font-bold text-5xl flex justify-between 
    text-black items-center py-5 "
        >
          {/* <h2 className=""></h2> */}
          <Link href={"/"}>
            <Image
              src="https://car-cleanify.vercel.app/assets/logo-BpOrj-RN.png"
              width={60}
              height={60}
              className="w-[60px] h-[60px]"
              alt="logo"
            />
          </Link>
          <ul className="font-semibold text-xl flex gap-5">
            <Link href={"/"}>Home</Link>
            <Link href={"/services"}>Services</Link>
            <Link href={"/reviews"}>Reviews</Link>
            <Link href={"/about-us"}>About Us</Link>
          </ul>
          {user ? (
            <Link href={"/dashboard"}>Dashboard</Link>
          ) : (
            <Link href={"/login"}>Log In</Link>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
