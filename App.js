import "./App.css";
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
const App = () => {
  const [selectedSeats, setSelectedSeats] = useState([]); //selected seats
  const [selectedMovie, setselectedMovie] = useState(null); //selected movie
  const [movies, setMovies] = useState([
    { _id: "1", name: "Inception" },
    { _id: "2", name: "Interstellar" },
    { _id: "3", name: "The Dark Knight" },
  ]); //all movies
  const [db, setDb] = useState([]);
  const seats = Array.from({ length: 5 }, () => new Array(5).fill(null)); //seats grid
  //already booked
  let bookedSeats = useMemo(() => {
    return db.flatMap((b) => b.seats.map((s) => s.seatId));
  }, [db]);
  //fetch movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        // later i fetch real api data
        let res = await axios.get("url");
        setMovies(res.data.movies);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMovies();
  }, []);
  //handle seat
  const handleSeat = (i, j) => {
    let seatId = `${i}-${j}`;
    if (bookedSeats.includes(seatId)) return;
    let exist = selectedSeats.some((s) => s.seatId === seatId);
    if (exist) {
      setSelectedSeats((prev) => prev.filter((s) => s.seatId !== seatId));
    } else {
      setSelectedSeats((prev) => [...prev, { i, j, seatId }]);
    }
  };
  //handle booking
  const handleBook = () => {
    if (selectedSeats.length === 0) {
      alert("please select seats");
      return;
    }
    if (selectedMovie === null) {
      alert("please select movie");
      return;
    }
    let B = {
      user: "@123", //just for ex in real world i use curr user from useContext();
      movie: selectedMovie,
      seats: selectedSeats,
    };
    setDb((prev) => [...prev, B]);
    setSelectedSeats([]);
    setselectedMovie(null);
  };
  return (
    <>
      <h1>🎟️ Movie Ticket Booking</h1>

      {/* all movies show */}
      <div className="movie-list">
        {movies.length > 0 ? (
          movies.map((m) => (
            <div className="movie-card" key={m._id}>
              <p>{m?.name}</p>
              <button onClick={() => setselectedMovie(m)}>{selectedMovie?.name===m.name?"Selected":"select"}</button>
            </div>
          ))
        ) : (
          <p>no movies yet</p>
        )}
      </div>
      {/* show selected data */}
      <div className="selected-info">
        <h2>🎯 Your Selection</h2>
        <p>
          <strong>Movie:</strong>{" "}
          {selectedMovie ? selectedMovie?.name : "Not selected yet"}
        </p>
        <p>
          <strong>Seats:</strong>
        </p>
        {selectedSeats.length > 0 ? (
          <ul>
            {selectedSeats.map((s) => (
              <li key={s.seatId}>{s.seatId}</li>
            ))}
          </ul>
        ) : (
          <p>Not selected yet</p>
        )}
      </div>
      {/* seats grid */}
      <div className="seat-grid">
        {seats.map((row, i) => (
          <div className="seat-row" key={i}>
            {row.map((col, j) => (
              <button
                className={
                  selectedSeats.some((s) => s.seatId === `${i}-${j}`)
                    ? "selected"
                    : "notSelected"
                }
                disabled={bookedSeats.includes(`${i}-${j}`)}
                key={j}
                onClick={() => handleSeat(i, j)}
              >
                {`${i}-${j}`}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* confirm booking */}
      <button className="book-btn" onClick={handleBook}>
        Book It
      </button>

      {/* show bookings history */}
      <div className="booking-history">
        <h2>📜 Booking History</h2>
        {db.map((b, index) => (
          <div className="booking-card" key={index}>
            <p>
              <strong>User:</strong> {b?.user}
            </p>
            <p>
              <strong>Movie:</strong> {b?.movie?.name}
            </p>
            <ul>
              {b.seats.map((s) => (
                <li key={s.seatId}>{s.seatId}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
