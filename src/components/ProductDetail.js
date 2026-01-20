import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header">
          <h3>Chi tiết sản phẩm</h3>
        </div>
        <div className="card-body">
          <h4>Tên sản phẩm: {product.name}</h4>
          <p>Mô tả: {product.description}</p>
          <p>Giá: {Number(product.price).toLocaleString('vi-VN')} VND</p>
          <Link to="/" className="btn btn-primary">Trở lại</Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;