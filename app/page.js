"use client"

import { useEffect, useState } from "react"
import { Card, Button, Row, Col } from "react-bootstrap"
import Link from "next/link"

export default function Home() {
  const [products, setProducts] = useState([])
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))

    const favs = JSON.parse(localStorage.getItem("favorites")) || []
    setFavorites(favs)
  }, [])

  const toggleFavorite = (id) => {
    let updated = []
    if (favorites.includes(id)) {
      updated = favorites.filter(fav => fav !== id)
    } else {
      updated = [...favorites, id]
    }
    setFavorites(updated)
    localStorage.setItem("favorites", JSON.stringify(updated))
  }

  return (
    <Row className="g-4 px-4">
      {products.map(product => (
        <Col key={product.id} xs={12} md={6} lg={3}>
          <Card className="h-100 shadow-sm">
            <Card.Img
              variant="top"
              src={product.image}
              style={{ height: "200px", objectFit: "contain" }}
            />
            <Card.Body>
              <Card.Title className="fs-6">{product.title}</Card.Title>
              <Card.Text className="text-muted">${product.price}</Card.Text>
              <div className="d-flex justify-content-between align-items-center">
                <Link href={`/product/${product.id}`} className="btn btn-primary btn-sm">
                  Details
                </Link>
                <Button
                  variant="light"
                  size="sm"
                  onClick={() => toggleFavorite(product.id)}
                >
                  {favorites.includes(product.id) ? "⭐" : "☆"}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  )
}
