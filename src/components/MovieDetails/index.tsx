import { Movie } from "@/types/type"

type EachMovie = {
    movie: Movie
    onClose: () => void
}


const MovieDetails = ({ movie, onClose }: EachMovie) => {
    return (
        <>
            <button className="p-2 bg-[#0B132B] text-amber-50 rounded-2xl uppercase hover:bg-[#FFACE4]" onClick={onClose}>Back</button>
            <div className="pt-6">
                <h2>{movie.name}</h2>
                <p>{`Released: ${movie.releaseDate}`}</p>
                <p>{`Actors: ${movie.mainActors.join(", ")}`}</p>
                <p>{movie.description}</p>

                <div className="flex justify-center pt-4">
                    <img className="w-[70%] rounded-md p-8" src={movie.image} alt={movie.name} />
                </div>
            </div>
        </>

    )
}
export default MovieDetails