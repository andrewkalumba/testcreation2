import { Movie } from "@/types/type";

type AllMovies = {
    displayMovies: Movie[];
    onSelectMovie: (item: Movie) => void;
};

const DisplayRandomMovies = ({ displayMovies, onSelectMovie }: AllMovies) => {
    return (
        <div className="h-[100vh] overflow-y-auto p-2 rounded-lg shadow-md">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayMovies.map((item, index) => (
                    <div
                        key={index}
                        data-testid="movie"
                        className="border rounded-lg shadow p-2 cursor-pointer hover:scale-105 transition"
                        onClick={() => onSelectMovie(item)}>

                        <img src={item.image} alt={item.name} className="w-full h-auto object-cover rounded-md" />

                        <ul role="list" className="mt-2 text-sm">
                            <li className="font-semibold">{item.name}</li>
                            <li className="text-[#EDF2F4]">{`Released: ${item.releaseDate}`}</li>
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DisplayRandomMovies;
