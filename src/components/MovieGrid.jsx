import React from "react";

// Tamil movies images
import tamil1 from "../assets/tamil1.jpg";
import tamil2 from "../assets/tamil2.jpg";
import tamil3 from "../assets/tamil3.jpg";
import tamil4 from "../assets/tamil4.jpg";
import tamil5 from "../assets/tamil5.jpg";
import tamil6 from "../assets/tamil6.jpg";
import tamil7 from "../assets/tamil7.jpg";
import tamil8 from "../assets/tamil8.jpg";
import tamil9 from "../assets/tamil9.jpg";
import tamil10 from "../assets/tamil10.jpg";

// English movies images
import english1 from "../assets/english1.jpg";
import english2 from "../assets/english2.jpg";
import english3 from "../assets/english3.jpg";
import english4 from "../assets/english4.jpg";
import english5 from "../assets/english5.jpg";
import english6 from "../assets/english6.jpg";
import english7 from "../assets/english7.jpg";
import english8 from "../assets/english8.jpg";
import english9 from "../assets/english9.jpg";
import english10 from "../assets/english10.jpg";

const tamilMovies = [
  { id: 1, title: "Leo", img: tamil1, description: "Action-thriller about a man seeking justice and uncovering dark secrets." },
  { id: 2, title: "Vaaranam aaiyaram", img: tamil2, description: "Touching drama that follows a father-son journey through love, loss, and life’s challenges." },
  { id: 3, title: "Viswasam", img: tamil3, description: "Action-packed family drama about a father fighting to protect his loved ones and honor." },
  { id: 4, title: "Phoenix", img: tamil4, description: "Sports Action movie ." },
  { id: 5, title: "Maharaja", img: tamil5, description: "Family action-drama about a courageous man who fights to protect his loved ones and uphold justice." },
  { id: 6, title: "Velaiyilla Pattathari 2", img: tamil6, description: "Comedy-drama about an unemployed man navigating career challenges and personal relationships." },
  { id: 7, title: "Dragon", img: tamil7, description: "Action-thriller about a fearless hero taking on powerful enemies to save the day." },
  { id: 8, title: "Kiss", img: tamil8, description: "Romantic drama exploring love, relationships, and the complexities of emotional connections." },
  { id: 9, title: "Amaran", img: tamil9, description: "Army is an action-packed story about a determined hero leading a team to fight injustice and protect the innocent." },
  { id: 10, title: "Vikram", img: tamil10, description: "Action thriller starring Kamal Haasan." },
];

const englishMovies = [
  { id: 1, title: "John Wick 2", img: english1, description: "Action thriller about a legendary assassin forced back into the deadly underworld to honor a blood oath." },
  { id: 2, title: "Captain America", img: english2, description: "Superhero action film about Steve Rogers, who fights for justice and freedom against powerful enemies." },
  { id: 3, title: "Avatar", img: english3, description: "Avatar is a sci-fi epic about humans exploring Pandora, where a disabled soldier joins the Navi to protect their world from exploitation." },
  { id: 4, title: "Spider-man", img: english4, description: "superhero story about Peter Parker, a young man gaining spider-like powers and learning to fight crime while balancing responsibility." },
  { id: 5, title: "The conjuring", img: english5, description: "supernatural horror film about paranormal investigators helping a family terrorized by a dark, malevolent spirit." },
  { id: 6, title: "Predator Badlands", img: english6, description: "Badlands is an action-packed sci-fi thriller where elite soldiers face a deadly alien hunter in a hostile wilderness." },
  { id: 7, title: "Titanic", img: english7, description: "Romantic drama about Jack and Rose, two lovers from different worlds, whose love unfolds aboard the ill-fated RMS Titanic." },
  { id: 8, title: "The Dark knight", img: english8, description: "Superhero thriller about Batman facing the chaotic Joker while trying to protect Gotham City." },
  { id: 9, title: "Inception", img: english9, description: "Mind-bending sci-fi thriller about a skilled thief who infiltrates dreams to plant ideas and manipulate reality." },
  { id: 10, title: "Gladiator", img: english10, description: "epic historical drama about a betrayed Roman general who seeks revenge against the emperor who murdered his family." },
];

function MovieCategory({ title, movies }) {
  return (
    <div className="mb-8">
        <h1 className="text-3xl font-bold mb-6 text-red-800">MOVIES</h1>
      <h2 className="text-xl font-bold text-black mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="relative cursor-pointer overflow-hidden rounded-lg group">
            <img
              src={movie.img}
              alt={movie.title}
              className="w-full h-full object-cover transform transition duration-300 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0  from-black/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition duration-300">
              <h3 className="text-sm font-bold text-white">{movie.title}</h3>
              <p className="text-xs text-gray-300">{movie.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MovieGrid() {
  return (
    <div className="px-5 bg-gray-100 py-8">
      <MovieCategory title="Tamil Movies" movies={tamilMovies} />
      <MovieCategory title="English Movies" movies={englishMovies} />
    </div>
  );
}
