import React, { useEffect, useState } from "react";
import { useFirebase } from "../context/firebase";
import BookCards from "../components/cards";

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const firebase = useFirebase();

  useEffect(() => {
    firebase.listAllBooks().then((data) => {
      setBooks(data);
    });
  }, []);

  return (
    <div
      className="py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #eef2f7 0%, #e2e8f0 100%)",
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2" style={{ letterSpacing: "0.5px" }}>
            📚 Available Books
          </h2>
          <p className="text-muted mb-0">
            Discover and explore your next favorite read
          </p>
        </div>

        {books.length === 0 && (
          <div className="text-center py-5">
            <div
              className="d-inline-block px-4 py-3 rounded-4 shadow-sm bg-white text-muted"
              style={{ fontSize: 15 }}
            >
              No books available right now
            </div>
          </div>
        )}

        <div className="row g-4">
          {books.map((book) => (
            <div
              className="col-sm-6 col-md-4 col-lg-3"
              key={book.id}
              style={{
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              <div className="h-100 hover-shadow">
                <BookCards book={book} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
