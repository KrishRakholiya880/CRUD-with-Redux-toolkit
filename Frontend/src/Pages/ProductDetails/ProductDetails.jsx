import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// CSS
import "./ProductDetails.css";
// Routing
import { Link, useParams } from "react-router-dom";
import { singleProduct } from "../../Redux/slices/productSlice/productSlice";

const ProductDetails = () => {
  // Dispatch
  const dispatch = useDispatch();

  // Params
  const { id } = useParams();

  // Selectors
  const product = useSelector((state) => state.product.product);
  const authData = useSelector((state) => state.auth.authData);

  // Get Single Product Data
  useEffect(() => {
    const getSingleProduct = async (id) => {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const resData = await response.json();
      dispatch(singleProduct(resData));
    };
    getSingleProduct(id);
  }, [dispatch, id]);

  if (!product) return <p className="container mt-4">Loading....</p>;

  return (
    <div className="product">
      <div className="container">
        <div className="row d-flex justify-content-center align-items-center">
          <div className="col col-12 col-lg-6">
            <div className="img-div">
              {product.images && product.images.length > 0 && (
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="img-fluid mb-3"
                />
              )}
            </div>
          </div>
          <div className="col col-12 col-lg-6">
            <div className="description-div">
              <p>
                <b>Title: </b>
                {product.title}
              </p>
              <p>
                <b>Description: </b>
                {product.description}
              </p>
              <p>
                <b>Category: </b> {product.category}
              </p>
              <p>
                <b>Rating: </b> {product.rating}
              </p>
              <p>
                <b>Price: </b> {product.price}
              </p>
              {authData ? (
                <Link to={"/"} className="btn btn-primary">
                  Back
                </Link>
              ) : (
                <Link to={"/products"} className="btn btn-primary">
                  Back
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
