import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProductAdd() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/products", formData);
      alert("Thêm sản phẩm thành công!");
      navigate("/"); 
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <h3>Thêm sản phẩm</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Tên sản phẩm</label>
          <input 
            type="text" className="form-control" 
            name="name" onChange={handleChange} required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Giá</label>
          <input 
            type="number" className="form-control" 
            name="price" onChange={handleChange} required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Mô tả</label>
          <textarea 
            className="form-control" name="description" 
            rows="3" onChange={handleChange} required 
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary me-2">Thêm</button>
        <button 
            type="button" className="btn btn-secondary" 
            onClick={() => navigate("/")}
        >
            Trở lại
        </button>
      </form>
    </div>
  );
}

export default ProductAdd;