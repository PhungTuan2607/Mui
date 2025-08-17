import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <Typography>Đang tải...</Typography>;

  return (
    <Container>
      <Card>
        <CardMedia
          component="img"
          style={{ width: "30%", height: "100%"}}
          image={product.image}
          alt={product.title}
        />
        <CardContent>
          <Typography variant="h5">{product.title}</Typography>
          <Typography variant="h6" color="text.secondary">
            ${product.price}
          </Typography>
          <Typography variant="body1" mt={2}>
            {product.description}
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
