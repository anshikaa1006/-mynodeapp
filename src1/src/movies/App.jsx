
import axios from "axios";
import { useEffect, useState } from "react";

const style = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))",
    gap: "1rem",
};

export function App() {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState("");
    const [debouncedTitle, setDebouncedTitle] = useState("");

    // Debouncing
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedTitle(title);
        }, 900);

        return () => clearTimeout(timeoutId);
    }, [title]);

    // Filter movies
    const filteredMovies = movies.filter((movie) =>
        movie.title
            ?.toLowerCase()
            .includes(debouncedTitle.trim().toLowerCase())
    );

    // Fetch movies from TMDB API
    useEffect(() => {
        const controller = new AbortController();

        const getMovies = async () => {
            try {
                const apiKey = import.meta.env.VITE_TMDB_API_KEY;

                if (!apiKey) {
                    throw new Error("Missing VITE_TMDB_API_KEY");
                }

                const res = await axios.get(
                    "https://api.themoviedb.org/3/movie/popular",
                    {
                        params: {
                            api_key: apiKey,
                            language: "en-US",
                            page: 1,
                        },
                        signal: controller.signal,
                    }
                );

                if (!controller.signal.aborted) {
                    setMovies(res.data.results || []);
                }
            } catch (err) {
                if (!axios.isCancel(err) && !controller.signal.aborted) {
                    console.error("Error fetching movies:", err);
                }
            }
        };

        getMovies();

        return () => controller.abort();
    }, []);

    return (
        <div className="hf bg71">
            <div className="bh5 p2 fxc jsb bg50">
                <h3>Movies App</h3>

                <input
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Search title..."
                    className="w15"
                />

                <button>Logout</button>
            </div>

            <main className="p2 mt2" style={style}>
                {filteredMovies.map((data) =>
                    data.poster_path ? (
                        <div key={data.id}>
                            <img
                                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                                alt={data.title || "Movie poster"}
                                style={{ width: "100%" }}
                            />
                        </div>
                    ) : null
                )}
            </main>
        </div>
    );
}
