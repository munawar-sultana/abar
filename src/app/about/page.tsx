"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen p-6 bg-white">
      <h2 className="text-3xl font-semibold text-blue-800 mb-4">About Us</h2>
      <p className="text-gray-700 max-w-2xl text-center">
        Skill Boost Academy is dedicated to providing high-quality online and
        offline courses. Our goal is to empower learners with practical
        knowledge in technology, freelancing, and creative skills.
      </p>
    </section>
  );
};

export default About;
