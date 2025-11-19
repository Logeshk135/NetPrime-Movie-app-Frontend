import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieGrid from "./components/MovieGrid";
import TVShows from "./pages/TvShows";
import Series from "./pages/Series";
import Footer from "./components/Footer";


export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div>
      <Navbar onSearch={(text) => setSearchTerm(text)} />
      <section id="home" className="pt-2">
        <Banner />
      </section>

      <section id="movies" className="pt-24">
        <MovieGrid search={searchTerm} />
      </section>

      <section id="tvshows" className="pt-24">
        <TVShows />
      </section>

      <section id="series" className="pt-24">
        <Series />
      </section>
      <Footer />
    </div>
  );
}
