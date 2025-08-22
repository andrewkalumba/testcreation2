"use client";
import React, { useState } from "react";
import { movies } from "@/data/movies";
import { Movie } from "@/types/type";

interface SearchMovieProps {
    onSelectMovie: (movie: Movie) => void;
}

const SearchMovie = ({ onSelectMovie }: SearchMovieProps) => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredMovies = movies.filter((movie) =>
        movie.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelectMovie = (movie: Movie) => {
        onSelectMovie(movie);
        setSearchTerm("");
    };

    return (
        <div className="flex justify-center">
            <input
                type="text"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && filteredMovies.length > 0 && (
                <ul role="list">
                    {filteredMovies.map((movie) => (
                        <li key={movie.name} onClick={() => handleSelectMovie(movie)} style={{ cursor: "pointer" }}>
                            {movie.name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SearchMovie;
