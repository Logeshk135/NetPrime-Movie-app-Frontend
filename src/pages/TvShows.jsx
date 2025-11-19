// TVShows.jsx
import React from "react";
import show1 from "../assets/show1.jpg";
import show2 from "../assets/show2.jpg";
import show3 from "../assets/show3.jpg";
import show4 from "../assets/show4.jpg";

const tvShows = [
  { id: 1, title: "Kalakka Povathu Yaaru", img: show1, description: "Tamil comedy reality show where contestants showcase their humor and compete to win the title of the best comedian." },
  { id: 2, title: "Cooku With Comali", img: show2, description: "Tamil cooking reality show where celebrity chefs team up with comedians (Comalis) to prepare dishes in a fun and entertaining way." },
  { id: 3, title: "Bigg Boss Tamil", img: show3, description: "Tamil with Kamal Haasan is a reality TV show where contestants live together in a house under constant surveillance, facing tasks, challenges, and eliminations each week." },
  { id: 4, title: "solluvatham unmai", img: show4, description: "Tamil talk show that exposes real-life social issues and personal stories, helping people seek justice and resolution." },
];

export default function TVShows() {
  return (
    <div className="pt-24 bg-gray-100 min-h-screen p-5 text-white">
     <h1 className="text-3xl font-bold mb-6 text-red-800"> TV Shows</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {tvShows.map((show) => (
          <div key={show.id} className="group cursor-pointer overflow-hidden rounded-lg relative">
            <img
              src={show.img}
              alt={show.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0  from-black/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition duration-300">
              <h2 className="font-semibold text-lg">{show.title}</h2>
              <p className="text-sm text-gray-300">{show.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
