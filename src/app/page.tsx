import React from 'react';
import Image from 'next/image'; // Import the Image component

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white shadow-lg rounded-lg min-h-[calc(100vh-150px)]"> {/* Adjusted min-h to account for navbar/footer space */}
      <h1 className="text-5xl font-extrabold text-blue-700 mb-6 text-center">
        Welcome to Our Next.js World!
      </h1>
      <p className="text-xl text-gray-700 mb-8 max-w-2xl text-center leading-relaxed">
        Discover amazing things built with Next.js 15, styled beautifully with Tailwind CSS.
      </p>

      <div className="relative w-full max-w-3xl h-96 mb-10 overflow-hidden rounded-xl shadow-xl">
        {/* Using Next.js Image component for optimization */}
        <Image
          src="/1.jpg" // Path to your image, make sure it's in the public directory
          alt="A person working on a coding desk with multiple monitors and a cup of coffee"
          layout="fill" // Makes the image fill the parent div
          objectFit="cover" // Covers the area without distortion
          className="rounded-xl"
          priority // Loads this image with high priority
        />
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Modern Web Development
        </h2>
        <p className="text-lg text-gray-600 max-w-xl">
          Leveraging the power of React, server components, and efficient styling to deliver performant and engaging user experiences.
        </p>
      </div>
    </div>
  );
};

export default HomePage;