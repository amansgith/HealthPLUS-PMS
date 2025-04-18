import PatientForm from "@/components/forms/PatientForm";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="flex h-screen">
      {/* Left Section: Content */}
      <section className="flex flex-col container items-center justify-center w-1/2 ">
        <div className=" text-left mt-80">
          <Image
            src="/assets/icons/logo.png"
            alt="Logo"
            height={150}
            width={150}
            className="mb-10 "
          />
          <PatientForm />
          <div className="text-14-regular flex justify-between mt-4 mb-4">
            <p className="justify-items-end text-dark-600 xl:text-left">
              &copy; 2025 HealthPLUS.
            </p>
            <Link href="/?admin=true" className="text-green-500 pl-24">
              Admin
            </Link>
          </div>
        </div>
      </section>

      {/* Right Section: Image */}
      <div className="w-1/2 h-full relative">
        <Image
          src="/assets/images/registerpage.jpg"
          alt="Register page Image"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default page;
