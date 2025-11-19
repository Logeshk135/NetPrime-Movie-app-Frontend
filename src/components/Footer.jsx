import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
      <footer className="bg-black text-white text-center py-6 mt-10 flex flex-col items-center">
  <p className="mb-2">© 2025 MovieApp. All rights reserved.</p>

  {/* Quick Links */}
  <div className="flex justify-center space-x-4 mb-2">
    <a href="#home" className="hover:text-gray-400">Home</a>
    <a href="#movies" className="hover:text-gray-400">Movies</a>
    <a href="#tvshows" className="hover:text-gray-400">TV Shows</a>
    <a href="#series" className="hover:text-gray-400">Series</a>
  </div>

  {/* Social Links */}
 <div className="flex justify-center space-x-6 text-xl">
  <a href="#" className="hover:text-blue-700"><FaFacebookF /></a>
  <a href="#" className="hover:text-blue-600"><FaTwitter /></a>
  <a href="#" className="hover:text-pink-600"><FaInstagram /></a>
</div>

</footer>
  );
}
