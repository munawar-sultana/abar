"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-r from-blue-100 to-purple-100">
      <img
        src="/munawar-academy.jpeg"
        alt="Skill Boost Academy"
        className="w-full max-w-lg rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold text-blue-900 mb-4">
        Skill Boost Academy
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl">
        Unlock your potential with modern skills! Learn programming, freelancing,
        design, languages and much more with us.
      </p>
    </main>
  );
};

export default Home;
