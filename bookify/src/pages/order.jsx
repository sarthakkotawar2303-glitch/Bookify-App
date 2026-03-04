import React, { useEffect, useState } from "react";
import { useFirebase } from "../context/firebase";
import { Card, Row, Col, Spinner, Badge, Button } from "react-bootstrap";

const OrderPage = () => {
  const firebase = useFirebase();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebase.user) return;

    const fetchOrders = async () => {
      try {
        const data = await firebase.fetchOrdersByUser(firebase.user.uid);
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [firebase.user]);

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div
      className="container py-5"
      style={{
        background: "linear-gradient(180deg, #eef2f7 0%, #e2e8f0 100%)",
        minHeight: "100vh",
      }}
    >
      <h2 className="mb-5 text-center fw-bold" style={{ letterSpacing: "0.5px" }}>
        📦 My Orders
      </h2>

      {orders.length === 0 && (
        <div className="text-center py-5">
          <div
            className="d-inline-block px-4 py-3 rounded-4 shadow-sm bg-white text-muted"
            style={{ fontSize: 15 }}
          >
            No orders found
          </div>
        </div>
      )}

      <Row className="g-4">
        {orders.map((order) => (
          <Col key={order.id} xs={12} md={6} lg={4}>
            <Card
              className="h-100 shadow-lg border-0 rounded-4 overflow-hidden"
              style={{
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              <Card.Img
                variant="top"
                src={order.imageURL}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="d-flex flex-column">
                <Card.Text className="mb-2 fw-semibold">
                  Buyer: <span className="fw-normal">{order.userEmail}</span>
                </Card.Text>

                <Card.Text className="mb-3 fw-semibold">
                  Quantity: <Badge bg="success">{order.qty}</Badge>
                </Card.Text>

                <small className="text-muted mb-3">Order placed successfully</small>

                <Button
                  variant="dark"
                  className="mt-auto w-100 fw-semibold"
                  style={{
                    transition: "0.3s",
                  }}
                >
                  View Order Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default OrderPage;
