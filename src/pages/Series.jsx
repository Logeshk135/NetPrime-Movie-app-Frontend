import React from "react";
import comedy1 from "../assets/comedy1.jpg";
import comedy2 from "../assets/comedy2.jpg";
import comedy3 from "../assets/comedy3.jpg";
import comedy4 from "../assets/comedy4.jpg";
import comedy5 from "../assets/comedy5.jpg";

import action1 from "../assets/action1.jpg";
import action2 from "../assets/action2.jpg";
import action3 from "../assets/action3.jpg";
import action4 from "../assets/action4.jpg";
import action5 from "../assets/action5.jpg";

const categories = [
  {
    title: "Comedy Series",
    shows: [
      { id: 1, title: "Friends", img: comedy1, description: "Classic comedy series." },
      { id: 2, title: "The Office", img: comedy2, description: "Workplace mockumentary." },
      { id: 3, title: "Heart Beat 2", img: comedy3, description: "Hospital drama series that delves into the lives of doctors" },
      { id: 4, title: "Parks and Recreation", img: comedy4, description: "Political satire comedy." },
      { id: 5, title: "How I Met Your Mother", img: comedy5, description: "Friends and love story." },
    ],
  },
  {
    title: "Action Series",
    shows: [
      { id: 1, title: "The Witcher", img: action1, description: "Fantasy action adventure." },
      { id: 2, title: "Stranger Things", img: action2, description: "Sci-fi thriller." },
      { id: 3, title: "Loki", img: action3, description: "Marvel superhero mischief." },
      { id: 4, title: "Arrow", img: action4, description: "Superhero vigilante action." },
      { id: 5, title: "The Mandalorian", img: action5, description: "Space western adventure." },
    ],
  },
];

export default function Series() {
  return (
    <div className="pt-24 bg-gray-100 min-h-screen p-5 text-black">
        <h1 className="text-3xl font-bold mb-6 text-red-800"> SERIES</h1>
      {categories.map((category) => (
        <div key={category.title} className="mb-10">
          <h2 className="text-2xl font-bold mb-4 cursor-pointer">{category.title}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {category.shows.map((show) => (
              <div key={show.id} className="group cursor-pointer overflow-hidden rounded-lg relative">
                <img
                  src={show.img}
                  alt={show.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0  from-black/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition duration-300">
                  <h3 className="font-semibold text-lg">{show.title}</h3>
                  <p className="text-sm text-gray-300">{show.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
