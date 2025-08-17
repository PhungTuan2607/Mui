import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { Box, Grid, Typography, TextField, Button, Stack } from "@mui/material";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import ProductList from "./page/ProductList";
import ProductDetail from "./page/ProductDetail";
import ProductCard from "./components/ProductCard";
// function App() {
//   return (
//     <div className="App">
//       <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/products" element={<ProductList />} />
//           <Route path="/products/:id" element={<ProductDetail />} />
//           <Route path="/add-product" element={<AddProduct />} />
//         </Routes>
//     </div>
//   );
// }

// export default App;
// import React, { useState, useEffect } from "react";

// import axios from "axios";

function App() {
  //   const [productName, setProductName] = useState("");
  //   const [productDesc, setProductDesc] = useState("");
  //   const [productPrice, setProductPrice] = useState("");
  //   const [products, setProducts] = useState([]);

  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     const newProduct = {
  //       id: products.length + 1,
  //       title: productName,
  //       description: productDesc,
  //       price: parseFloat(productPrice),
  //       image: "https://via.placeholder.com/150", // ảnh tạm
  //     };
  //     setProducts([newProduct, ...products]);
  //     setProductName("");
  //     setProductDesc("");
  //     setProductPrice("");
  //   };

  //   useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const response = await axios.get("https://fakestoreapi.com/products");
  //         setProducts(response.data);
  //       } catch (error) {
  //         console.error("Error fetching data:", error);
  //       }
  //     };
  //     fetchData();
  //   }, []);

  //   return (
  //     <Box sx={{ p: 4 }}>
  //       <Typography variant="h4" gutterBottom style={{textAlign: 'center'}}>
  //         Quản lý sản phẩm
  //       </Typography>

  //       {/* Form nhập sản phẩm */}
  //       <Box
  //         component="form"
  //         onSubmit={handleSubmit}
  //         sx={{ maxWidth: 500, mb: 4 }}
  //         style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '100%' }}
  //       >
  //         <Stack spacing={2}>
  //           <TextField
  //             label="Tên sản phẩm"
  //             variant="outlined"
  //             fullWidth
  //             value={productName}
  //             onChange={(e) => setProductName(e.target.value)}
  //           />
  //           <TextField
  //             label="Mô tả"
  //             variant="outlined"
  //             fullWidth
  //             value={productDesc}
  //             onChange={(e) => setProductDesc(e.target.value)}
  //           />
  //           <TextField
  //             label="Giá"
  //             type="number"
  //             variant="outlined"
  //             fullWidth
  //             value={productPrice}
  //             onChange={(e) => setProductPrice(e.target.value)}
  //           />
  //           <Button variant="contained" color="primary" type="submit">
  //             Thêm sản phẩm
  //           </Button>
  //         </Stack>
  //       </Box>

  //       {/* Hiển thị danh sách sản phẩm */}
  //       <Grid container spacing={3}>
  //         {products.map((product) => (
  //           <Grid size={3} item xs={12} sm={6} md={4} key={product.id}>
  //             <Box>
  //               <Typography variant="h6">{product.title}</Typography>
  //               <Typography variant="body2" sx={{ mb: 1 }}>
  //                 {product.description}
  //               </Typography>
  //               <Typography variant="body1" color="primary">
  //                 Giá: ${product.price}
  //               </Typography>
  //               <Box
  //                 component="img"
  //                 src={product.image}
  //                 alt={product.title}
  //                 sx={{ width: "50%", mt: 2 }}
  //               />
  //             </Box>
  //           </Grid>
  //         ))}
  //       </Grid>
  //     </Box>
  //   );
  // }

  // export default App;
  return (
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
  );
}

export default App;