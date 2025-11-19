import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (id) => {
        const sec = document.getElementById(id);
        sec?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false); // close menu on mobile click
    };

    return (
        <nav className="bg-black text-white fixed w-full z-50 shadow">
            {/* Desktop & Top Layer merged */}
            <div className="hidden md:flex justify-between items-center px-6 py-4 bg-black">
                <h1
                    className="text-2xl font-bold cursor-pointer"
                    onClick={() => scrollToSection("home")}
                >
                    <span className="text-white bg-red-700 rounded-md">N</span><span>P</span>    < span className="text-red-700">NET</span> PRIME
                </h1>

                <div className="flex space-x-6">
                    <button onClick={() => scrollToSection("home")}>Home</button>
                    <button onClick={() => scrollToSection("movies")}>Movies</button>
                    <button onClick={() => scrollToSection("tvshows")}>TV Shows</button>
                    <button onClick={() => scrollToSection("series")}>Series</button>
                </div>
            </div>

            {/* Mobile Top Layer */}
            <div className="flex items-center justify-between px-4 py-3 md:hidden">
                <h1
                    className="text-2xl font-bold cursor-pointer"
                    onClick={() => scrollToSection("home")}
                >
                   <span className="text-white bg-red-700 rounded-md">N</span><span>P</span>    < span className="text-red-700">NET</span> PRIME
                </h1>

                {/* Hamburger */}
                <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-black px-4 py-4 space-y-2">
                    <button
                        className="block w-full text-left py-2 border-b border-gray-700"
                        onClick={() => scrollToSection("home")}
                    >
                        Home
                    </button>
                    <button
                        className="block w-full text-left py-2 border-b border-gray-700"
                        onClick={() => scrollToSection("movies")}
                    >
                        Movies
                    </button>
                    <button
                        className="block w-full text-left py-2 border-b border-gray-700"
                        onClick={() => scrollToSection("tvshows")}
                    >
                        TV Shows
                    </button>
                    <button
                        className="block w-full text-left py-2"
                        onClick={() => scrollToSection("series")}
                    >
                        Series
                    </button>
                </div>
            )}
        </nav>

    );
}
