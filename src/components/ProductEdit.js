import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/products/${id}`)
      .then(res => setFormData(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/products/${id}`, formData);
      alert("Cập nhật thành công!");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <h3>Sửa sản phẩm</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Tên sản phẩm</label>
          <input 
            type="text" className="form-control" 
            name="name" value={formData.name} 
            onChange={handleChange} required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Giá</label>
          <input 
            type="number" className="form-control" 
            name="price" value={formData.price} 
            onChange={handleChange} required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Mô tả</label>
          <textarea 
            className="form-control" name="description" rows="3"
            value={formData.description} onChange={handleChange} required 
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary me-2">Sửa</button>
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

export default ProductEdit;