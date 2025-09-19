"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex items-center justify-center p-6">
      <div className="flex flex-col md:flex-row items-center bg-white shadow-xl rounded-3xl overflow-hidden max-w-4xl">
        <Image
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
          alt="About"
          width={500}
          height={400}
          className="object-cover w-full md:w-1/2 h-64 md:h-full"
        />
        <div className="p-6 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-3">About Us</h1>
          <p className="text-lg text-gray-600">
            We love building beautiful, responsive web interfaces using Next.js.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
