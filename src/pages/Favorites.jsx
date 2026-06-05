import "../css/Favorites.css"
import {useMovieContext} from "../context/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites(){
    const{favorites} = useMovieContext();

    if (favorites.length > 0){
        return (
            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="movies-grid"> {/*key property needed for map and likewise elements */}
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id}/>
                    ))}
                </div>
            </div>
        );
    }
    return (
        <div className="favorites-empty">
            <h2>Favorite Movies Yet</h2>
            <p>Start adding movies to your favorites and they will appear here.</p>
        </div>
    )
}

export default Favorites