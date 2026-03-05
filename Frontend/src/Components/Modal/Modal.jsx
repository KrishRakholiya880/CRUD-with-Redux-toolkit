import React, { useEffect, useState } from "react";
// CSS
import "./Modal.css";

const Modal = ({ onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    images: "",
    title: "",
    description: "",
    category: "",
    rating: "",
    price: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        images: initialData.images ? initialData.images[0] : "",
        title: initialData.title ? initialData.title : "",
        description: initialData.description ? initialData.description : "",
        category: initialData.category ? initialData.category : "",
        rating: initialData.rating ? initialData.rating : "",
        price: initialData.price ? initialData.price : "",
      });
    } else {
      setFormData({
        images: "",
        title: "",
        description: "",
        category: "",
        rating: "",
        price: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      ...formData,
      images: [formData.images],
    };
    onSubmit(newProduct);
    onClose();
    setFormData({
      images: "",
      title: "",
      description: "",
      category: "",
      rating: "",
      price: "",
    });
  };

  return (
    <div className="add-product-modal-overlay">
      <div className="add-product-modal d-flex flex-column gap-4">
        <div className="modal-title d-flex justify-content-between align-items-center">
          <h3>{initialData ? "Update Product" : "Add Product"}</h3>
          <button className="close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="modal-inputs">
          <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="productImg">Product Image:</label>
              <input
                type="file"
                id="productImg"
                name="images"
                className="form-control"
                placeholder="Select an image"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    images: e.target.files[0]
                      ? [URL.createObjectURL(e.target.files[0])]
                      : [],
                  }))
                }
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="productTitle">Product Title:</label>
              <input
                type="text"
                id="productTitle"
                name="title"
                value={formData.title}
                className="form-control"
                placeholder="Enter a title"
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="productDeacription">Product Description:</label>
              <input
                type="text"
                id="productDeacription"
                name="description"
                value={formData.description}
                className="form-control"
                placeholder="Enter a description"
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="productCategory">Product Category:</label>
              <input
                type="text"
                id="productCategory"
                name="category"
                value={formData.category}
                className="form-control"
                placeholder="Enter a category"
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="productRating">Product Rating:</label>
              <input
                type="number"
                id="productRating"
                name="rating"
                value={formData.rating}
                className="form-control"
                placeholder="Enter a rating"
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="productPrice">Product Price:</label>
              <input
                type="number"
                id="productPrice"
                name="price"
                value={formData.price}
                className="form-control"
                placeholder="Enter a price"
                onChange={handleChange}
              />
            </div>
            <button className="btn btn-success w-100 text-center mt-3">
              {initialData ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;
