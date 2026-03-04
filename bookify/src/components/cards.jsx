import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { useNavigate } from "react-router-dom";

const BookCards = ({ book }) => {
  const navigate = useNavigate();

  if (!book) return null;

  return (
    <Card
      className="h-100 border-0 shadow-lg"
      style={{
        borderRadius: "14px",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <div
        className="overflow-hidden"
        style={{ borderTopLeftRadius: "14px", borderTopRightRadius: "14px" }}
      >
        <Card.Img
          src={book.imageURL}
          alt={book.name}
          style={{
            height: "230px",
            objectFit: "cover",
            transition: "transform 0.4s ease",
          }}
          className="book-image"
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title
          className="fw-semibold text-truncate"
          style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}
        >
          {book.name}
        </Card.Title>

        <Card.Text className="text-muted small mb-2">ISBN: {book.isbn}</Card.Text>

        <div className="mb-3">
          <Badge
            bg="success"
            className="fs-6 px-3 py-2"
            style={{ borderRadius: "12px" }}
          >
            ₹ {book.price}
          </Badge>
        </div>

        <Button
          variant="dark"
          className="mt-auto w-100 fw-semibold shadow-sm"
          style={{
            borderRadius: "10px",
            transition: "all 0.3s ease",
          }}
          onClick={() => navigate(`/books/view/${book.id}`)}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BookCards;
