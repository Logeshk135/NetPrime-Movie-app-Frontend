import React, { useState, useEffect } from "react";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";
import banner4 from "../assets/banner4.jpg";
import banner5 from "../assets/banner5.jpg";
import banner6 from "../assets/banner6.jpg";
import banner7 from "../assets/banner7.jpg";
import banner8 from "../assets/banner8.jpg";
import banner9 from "../assets/banner9.jpg";
import banner10 from "../assets/banner10.jpg";

const banners = [
    {
        id: 1,
        img: banner1,
        title: "Vaaranam Aayiram",
        description:
            "A touching tale of a son's journey to understand his father, filled with love, loss, and self-discovery.",
        ranking: "#1 Worldwide",
        tags: ["NEW MOVIE", "IMDb 6.7", "2 h 55 min", "2025", "X-Ray", "HDR", "UHD", "U/A 16+", "Drama • Romance"],
        note: "Rentals include 30 days to start watching this video and 48 hours to finish once started.",
    },
    {
        id: 2,
        img: banner2,
        title: "Captain America",
        description:
            "Steve Rogers becomes the super-soldier Captain America to protect the world.",
        ranking: "#2 in India",
        tags: ["NEW MOVIE", "IMDb 7.5", "2 h 40 min", "2024", "HDR", "UHD", "U/A 13+", "Action • Adventure"],
        note: "Rentals include 30 days to start watching this video and 48 hours to finish once started.",
    },
    {
        id: 3,
        img: banner3,
        title: "Leo",
        description: "A mysterious man’s violent past resurfaces when danger returns.",
        ranking: "#3 Worldwide",
        tags: ["NEW MOVIE", "IMDb 7.8", "2 h 44 min", "2023", "HDR", "UHD", "U/A 16+", "Action • Thriller"],
        note: "Rentals include 30 days to start watching this video and 48 hours to finish once started.",
    },
    {
        id: 4,
        img: banner4,
        title: "Amaran",
        description: "An emotional and intense journey of love, war, and sacrifice.",
        ranking: "#4 Worldwide",
        tags: ["NEW MOVIE", "IMDb 7.9", "2 h 20 min", "2024", "HDR", "UHD", "PG-13", "Action • Love Story"],
        note: "Rentals include 30 days to start watching this video and 48 hours to finish once started.",
    },
    {
        id: 5,
        img: banner5,
        title: "Titanic",
        description:
            "A tragic love story unfolds aboard the ill-fated RMS Titanic.",
        ranking: "#5 in India",
        tags: ["Classic", "IMDb 8.0", "3 h 15 min", "1997", "HDR", "UHD", "PG-13", "Romance • Drama"],
        note: "Rentals include 30 days to start watching this video and 48 hours to finish once started.",
    },
    {
        id: 6,
        img: banner6,
        title: "The Witcher",
        description:
            "Geralt, a mutated monster hunter, struggles to find his place in a world of wicked humans.",
        ranking: "#6 Worldwide",
        tags: ["Series", "IMDb 8.2", "Fantasy", "HDR", "UHD", "U/A 16+", "Action • Fantasy"],
        note: "Available to watch anytime.",
    },
    {
        id: 7,
        img: banner7,
        title: "Stranger Things",
        description:
            "A group of kids uncover supernatural secrets in their small town.",
        ranking: "#7 in India",
        tags: ["Series", "IMDb 8.5", "Sci-Fi", "UHD", "U/A 16+", "Sci-Fi • Thriller"],
        note: "Available to watch anytime.",
    },
    {
        id: 8,
        img: banner8,
        title: "Loki",
        description:
            "The God of Mischief faces time-bending chaos in a new multiverse adventure.",
        ranking: "#8 Worldwide",
        tags: ["Series", "IMDb 8.1", "Marvel", "UHD", "PG-13", "Action • Adventure"],
        note: "Available to watch anytime.",
    },
    {
        id: 9,
        img: banner9,
        title: "The Mandalorian",
        description:
            "A bounty hunter travels through the galaxy protecting a mysterious child.",
        ranking: "#9 in India",
        tags: ["Series", "IMDb 8.3", "Sci-Fi", "UHD", "PG-13", "Action • Sci-Fi"],
        note: "Available to watch anytime.",
    },
    {
        id: 10,
        img: banner10,
        title: "Heart Beat 2",
        description:
            "A dramatic medical series exploring emotional and intense hospital moments.",
        ranking: "#10 Worldwide",
        tags: ["Series", "IMDb 7.6", "Drama", "UHD", "U/A 13+", "Medical • Drama"],
        note: "Available to watch anytime.",
    }
];

export default function Banner() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % banners.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-96 md:h-[650px] w-full overflow-hidden rounded-lg mb-8">
            {banners.map((banner, index) => (
                <div
                    key={banner.id}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <img
                        src={banner.img}
                        alt={banner.title}
                        className="w-full h-full mt-20 object-cover"
                    />

                    {/* Banner Content */}
                    <div className="absolute bottom-4 sm:bottom-10 left-4 sm:left-10 text-white bg-black/50 p-4 sm:p-6 rounded max-w-xs sm:max-w-sm md:max-w-lg space-y-2 sm:space-y-3">
                        <span className="text-xs sm:text-sm font-semibold uppercase">{banner.ranking}</span>

                        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold">{banner.title}</h2>

                        <p className="text-sm sm:text-lg md:text-2xl">{banner.description}</p>

                        <div className="flex flex-wrap gap-1 sm:gap-2 text-xs sm:text-sm">
                            {banner.tags.map((tag, idx) => (
                                <span key={idx}>{tag}</span>
                            ))}
                        </div>

                        <p className="text-[10px] sm:text-xs text-gray-300 mt-1 sm:mt-2">{banner.note}</p>
                    </div>

                </div>
            ))}
        </div>
    );
}
