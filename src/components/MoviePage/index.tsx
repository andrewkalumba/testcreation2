"use client"
import React, { useState } from "react";
import { movies } from "@/data/movies"
import HomePresentation from "../HomePresentation"
import { Movie } from "@/types/type";


const MoviePage = () => {
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

    if (selectedMovie) {
        return (
            <div>
                <p>Mock MovieDetails: {selectedMovie.name}</p>
                <button onClick={() => setSelectedMovie(null)}>Close</button>
            </div>
        );
    }

    return (
        <div>
            <HomePresentation />
            <ul>
                {movies.map((movie) => (<li key={movie.name}>
                    <button onClick={() => setSelectedMovie(movie)}>
                        {movie.name}
                    </button>
                </li>
                ))}
            </ul>
        </div>
    );
}

export default MoviePage