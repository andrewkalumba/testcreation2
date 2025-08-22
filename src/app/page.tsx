"use client";

import { useState } from "react";
import { movies } from "@/data/movies";
import HomePresentation from "@/components/HomePresentation";
import SearchMovie from "@/components/SearchMovie";
import MovieDetails from "@/components/MovieDetails";
import DisplayRandomMovies from "@/components/DisplayRandomMovies";
import "./globals.css";
import { Movie } from "@/types/type";

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<null | (Movie)>(
    null
  );

  return (
    <div className="min-h-screen flex flex-col">
      <SearchMovie onSelectMovie={(movie) => setSelectedMovie(movie)} />
      <div className="flex justify-center items-center flex-1">
        <main className="flex flex-col md:flex-row gap-10 p-10 rounded-lg">

          <div className="flex-1">
            {!selectedMovie ? (
              <HomePresentation />
            ) : (
              <MovieDetails
                movie={selectedMovie}
                onClose={() => setSelectedMovie(null)}
              />
            )}
          </div>

          <div className="flex-1">
            <DisplayRandomMovies
              onSelectMovie={(movie) => setSelectedMovie(movie)} displayMovies={movies}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
