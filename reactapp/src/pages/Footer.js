import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-800 text-white text-center py-4 mt-10">
      <p>© {new Date().getFullYear()} My Groc. All rights reserved.</p>
      <div className="flex justify-center space-x-6 mt-2">
        <button className="hover:underline">Privacy Policy</button>
        <button className="hover:underline">Terms</button>
        <button className="hover:underline">Contact</button>
      </div>
    </footer>
  );
}
