"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="flex flex-col md:flex-row items-center bg-white shadow-xl rounded-3xl overflow-hidden max-w-4xl">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Home"
          width={500}
          height={400}
          className="object-cover w-full md:w-1/2 h-64 md:h-full"
        />
        <div className="p-6 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-3">Welcome Home</h1>
          <p className="text-lg text-gray-600">
            Explore the world of creativity with our Next.js website.
          </p>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
