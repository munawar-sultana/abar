"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <h2 className="text-3xl font-semibold text-purple-800 mb-4">Contact Us</h2>
      <p className="text-gray-600 mb-6 text-center">
        Have questions? Get in touch with us today!
      </p>
      <form className="w-full max-w-md bg-white shadow-md rounded-2xl p-6">
        <input
          type="text"
          placeholder="munawar sultana"
          className="w-full border rounded-lg p-2 mb-4"
        />
        <input
          type="email"
          placeholder="+923013668095"
          className="w-full border rounded-lg p-2 mb-4"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg p-2 mb-4"
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;
