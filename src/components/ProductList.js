import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true); 
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/products/${selectedId}`);
      setShowModal(false);
      fetchProducts(); 
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header">
          <h3>Danh sách sản phẩm</h3>
        </div>
        <div className="card-body">
          <Link to="/products/add" className="btn btn-success mb-3">
            Thêm mới
          </Link>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Tên sản phẩm</th>
                <th>Mô tả</th>
                <th>Giá</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product.id}>
                  <td>{index + 1}</td>
                  <td>
                    <Link to={`/products/detail/${product.id}`}>
                      {product.name}
                    </Link>
                  </td>
                  <td>{product.description}</td>
                  <td>{Number(product.price).toLocaleString('vi-VN')} VND</td>
                  <td>
                    <Link
                      to={`/products/edit/${product.id}`}
                      className="btn btn-primary me-2"
                    >
                      Sửa
                    </Link>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteClick(product.id)}
                    >
                      Xoá
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-body">
                <p>Bạn chắc chắn muốn xoá sản phẩm này?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList;