import React from "react";
import Banner from "../components/Banner";
import MovieGrid from "../components/MovieGrid";

export default function Home() {
  return (
    <div className="pt-24 bg-white min-h-screen">
      <Banner />
      <MovieGrid />
    </div>
  );
}
