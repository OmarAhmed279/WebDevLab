class movie {
    constructor(name, rating, review) {
        this.name = name;
        this.rating = rating;
        this.review = review;
    }
}

function App() {
    const [movies, setMovies] = React.useState([]);
    const [name, setName] = React.useState("");
    const [rating, setRating] = React.useState(0);
    const [review, setReview] = React.useState("");

    function handleAddMovie() {
        const newMovie = new movie(name, rating, review);
        setMovies([...movies, newMovie]);
        setName("");
        setRating(0);
        setReview("");
    }

    const renderStars = (num) =>
    {
        return '⭐'.repeat(num);
    }

    return (
        <div>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter movie name" />
            <input type="number" max="5" min="0" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="Enter movie rating" />
            <input type="text" value={review} onChange={(e) => setReview(e.target.value)} placeholder="Enter movie review" />
            <button onClick={handleAddMovie}>Add Movie</button>
            <h3>All Movies ({movies.length})</h3>
            <ul>
                {movies.map((movie, index) => (
                    <li key={index}>
                        <strong>{movie.name}</strong> - Rating: {renderStars(movie.rating)} - Review: {movie.review}
                        <button text="Delete" onClick={() => {
                            const updatedMovies = movies.filter((_, i) => i !== index);
                            setMovies(updatedMovies);
                        }}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);

root.render(<App />);