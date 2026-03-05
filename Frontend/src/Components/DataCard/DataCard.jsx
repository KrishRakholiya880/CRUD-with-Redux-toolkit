import React from "react";
// CSS
import "./DataCard.css";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const DataCard = ({
  id,
  image,
  title,
  description,
  category,
  rating,
  price,
  onRemove,
  onEdit,
}) => {
  // Selectors
  const userData = useSelector((state) => state.auth.userData);

  return (
    <>
      <Link to={`/products/${id}`} className="card-div">
        <div className="img-div text-center">
          <img
            src={Array.isArray(image) ? image[0] : image}
            alt="productImg"
            className="img-fluid"
          />
        </div>
        <p>
          <b>Title: </b>
          {title.length > 10 ? title.slice(0, 10) + "..." : title}
        </p>
        <p>
          <b>Description: </b>{" "}
          {description.length > 20
            ? description.slice(0, 20) + "..."
            : description}
        </p>
        <p>
          <b>Category: </b> {category}
        </p>
        <p>
          <b>Rating: </b> {rating}
        </p>
        <p>
          <b>Price: </b> ${price}
        </p>
        {userData ? (
          <div className="d-flex justify-content-start align-items-center">
            <div className="btn-div">
              <button
                className="edit-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onEdit();
                }}>
                Edit
              </button>
              <button
                className="remove-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onRemove();
                }}>
                Remove
              </button>
            </div>
          </div>
        ) : (
          <></>
        )}
      </Link>
    </>
  );
};

export default DataCard;
