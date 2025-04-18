import RegisterForm from "@/components/forms/RegisterForm";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex h-screen">
      {/* Left Section: Content */}
      <section className="flex flex-col container items-center justify-center w-1/2">
        <div className=" text-left">
          <Image
            src="/assets/icons/logo.png"
            alt="Logo"
            height={200}
            width={200}
            className="mb-10"
          />

          {/* Form or other content */}
          <RegisterForm/>
          <div className="text-14-regular flex justify-between mt-4">
            <p className="justify-items-end text-dark-600 xl:text-left">&copy; 2025 HealthPLUS.</p>
            <Link href="/?admin=true" className="text-green-500 pl-24">Admin</Link>
          </div>
        </div>
      </section>

      {/* Right Section: Image */}
      <div className="w-1/2 h-full relative">
        <Image
          src="/assets/images/authpageimg.jpg"
          alt="Authpage Image"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}