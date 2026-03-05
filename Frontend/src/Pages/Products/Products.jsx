import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// Reducers
import {
  addProduct,
  allProducts,
  removeProduct,
  updateProduct,
} from "../../Redux/slices/productSlice/productSlice";
// Components
import DataCard from "../../Components/DataCard/DataCard";
import Modal from "../../Components/Modal/Modal";

const Home = () => {
  // Dispatch
  const dispatch = useDispatch();

  // Selectors
  // const userData = useSelector((state) => state.auth.userData);
  const adminData = useSelector((state) => state.auth.adminData);
  const products = useSelector((state) => state.product.products);
  const searchKey = useSelector((state) => state.product.searchKey);

  // States
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);
  const limit = 15;

  // Filtering Data by Search Bar
  const filteringData = Array.isArray(products)
    ? products.filter((item) =>
        item.title.toLowerCase().includes(searchKey.toLowerCase())
      )
    : [];

  // Show All Products
  useEffect(() => {
    const showAllProducts = async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        );
        const resData = await response.json();
        setTotal(resData.total);
        dispatch(allProducts(resData.products));
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    };
    showAllProducts();
  }, [dispatch, skip]);

  // Add New Product
  const addNewProduct = async (newProductData) => {
    try {
      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProductData),
      });
      const resData = await response.json();
      dispatch(addProduct(resData));
    } catch (err) {
      console.log(err);
    }
  };

  // Update Product
  const handleEdit = (productData) => {
    setEditingProduct(productData);
    setIsModalOpen(true);
  };

  const updateProductData = async (newData) => {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${editingProduct.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newData),
        }
      );
      const resData = await response.json();
      dispatch(updateProduct(resData));
    } catch (err) {
      console.log(err);
    }
  };

  // Remove Product
  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "DELETE",
      });
      const resData = await response.json();
      console.log(resData);
      dispatch(removeProduct(id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="container">
        <div className="mt-5 ms-4">
          {adminData ? (
            <button
              className="btn btn-primary"
              onClick={() => setIsModalOpen(true)}>
              Add Product
            </button>
          ) : (
            <></>
          )}
        </div>
        {isModalOpen && (
          <Modal
            onClose={() => setIsModalOpen(false)}
            onSubmit={editingProduct ? updateProductData : addNewProduct}
            initialData={editingProduct}
          />
        )}
        {loading ? (
          <div className="loader"></div>
        ) : (
          <>
            <div className="d-flex justify-content-center align-items-center flex-wrap">
              {filteringData.map((item) => (
                <DataCard
                  key={item.id}
                  id={item.id}
                  image={item.images}
                  title={item.title}
                  description={item.description}
                  category={item.category}
                  price={item.price}
                  rating={item.rating}
                  onEdit={() => handleEdit(item)}
                  onRemove={() => deleteProduct(item.id)}
                />
              ))}
            </div>
            {filteringData.length < total && (
              <div className="text-center my-3">
                <button
                  className="btn btn-primary"
                  onClick={() => setSkip(limit + skip)}>
                  Show More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
