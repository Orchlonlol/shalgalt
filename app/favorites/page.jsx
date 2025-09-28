"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, Row, Col } from "react-bootstrap"

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || []
    setFavorites(favs)

    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  const favProducts = products.filter(p => favorites.includes(p.id))

  return (
    <Row className="g-4 px-4">
      {favProducts.map(product => (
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
              <Link href={`/product/${product.id}`} className="btn btn-primary btn-sm">
                Details
              </Link>
            </Card.Body>
          </Card>
        </Col>
      ))}

      {favProducts.length === 0 && (
        <p className="text-center text-muted mt-5">No favorite products found.</p>
      )}
    </Row>
  )
}
