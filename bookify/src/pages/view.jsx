import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { useParams } from "react-router-dom";
import { useFirebase } from "../context/firebase.jsx";
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

const ViewPage = () => {
    const { bookId } = useParams();
    const firebase = useFirebase();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1)

    useEffect(() => {
        firebase
            .getById(bookId)
            .then((data) => setBook(data))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, [bookId,firebase]);

    const bookOrder = async() => {
       await firebase.createBookOrder(book,bookId, qty)
    }

    // 🔄 Loading UI
    if (loading) {
        return (
            <div className="text-center mt-5">
                <h3>Loading book details...</h3>
            </div>
        );
    }

    //  If book not found
    if (!book) {
        return (
            <div className="text-center mt-5">
                <h3>Book not found</h3>
            </div>
        );
    }



    return (
        <div className="d-flex justify-content-center mt-5">
            <Card className="shadow-lg border-0" style={{ width: "24rem" }}>

                {/*  Book Image */}
                <Card.Img
                    variant="top"
                    src={book.imageURL}
                    style={{
                        height: "300px",
                        objectFit: "cover",
                    }}
                />

                <Card.Body>
                    {/* 📖 Title */}
                    <Card.Title className="fw-bold mb-2">
                        {book.name}
                    </Card.Title>

                    {/* 📄 ISBN */}
                    <Card.Text className="text-muted mb-1">
                        ISBN: {book.isbn}
                    </Card.Text>

                    {/* 👤 Owner */}
                    <Card.Text className="small text-secondary mb-3">
                        Seller: {book.userEmail}
                    </Card.Text>

                    {/*  Price */}
                    <Card.Text className="fs-5 fw-semibold text-success mb-4">
                        ₹ {book.price}
                    </Card.Text>
                    {/* qty */}
                    <InputGroup className="mb-3">
                        <InputGroup.Text id="basic-addon1">Quantity</InputGroup.Text>
                        <Form.Control
                            type="Number"
                            placeholder="Enter Quantity"
                            aria-label="Quantity"
                            aria-describedby="basic-addon1"
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                        />
                    </InputGroup>

                    {/*  Order Button */}
                    <Button onClick={bookOrder} variant="success" className="w-100">
                        Order Now
                    </Button>
                </Card.Body>
            </Card>
        </div>
    );
};

export default ViewPage;
