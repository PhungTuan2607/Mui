import { useEffect, useState } from "react";
import {
  Box,
  CardActionArea,
  Stack,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom style={{ textAlign: "center" }}>
        Quản lý sản phẩm
      </Typography>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid size={3} item xs={12} sm={6} md={4} key={product.id}>
            <CardActionArea onClick={() => navigate(`/product/${product.id}`)}>
              <Box>
                <Box
                  component="img"
                  src={product.image}
                  alt={product.title}
                  sx={{ width: "50%", mt: 2 }}
                />
              </Box>
              <Typography variant="h6">{product.title}</Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                {product.description}
              </Typography>
              <Typography variant="body1" color="primary">
                Giá: ${product.price}
              </Typography>{" "}
            </CardActionArea>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
export default ProductList;
