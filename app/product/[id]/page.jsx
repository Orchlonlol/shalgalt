"use client"

import { useEffect, useState } from "react"
import { Card, Spinner } from "react-bootstrap"

export default function ProductDetail({ params }) {
  const { id } = params
  const [product, setProduct] = useState(null)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [id])

  if (!product) return <div className="text-center mt-5"><Spinner animation="border" /></div>

  return (
    <Card className="m-4 p-4 shadow">
      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: "300px", objectFit: "contain" }}
      />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text className="fw-bold">${product.price}</Card.Text>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text className="fst-italic">Category: {product.category}</Card.Text>
      </Card.Body>
    </Card>
  )
}
