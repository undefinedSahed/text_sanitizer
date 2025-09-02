import Image from "next/image";
import React from "react";
import ThemeToggleButton from "./theme-toggler";

export default function Navbar() {
  return (
    <header className="h-12 flex justify-between items-center border-b">
      <div className="custom-container flex justify-between items-center">
        <Image
          src="/images/saa_logo.png"
          alt="ScaleUp Ads Agency Logo"
          width={100}
          height={50}
          className="object-contain w-auto h-auto bg-black dark:bg-transparent"
        />
        <div className="">
          <ThemeToggleButton />
        </div>
      </div>
    </header>
  );
}
