import React from "react";
import { useDispatch, useSelector } from "react-redux";
// CSS
import "./Header.css";
// Routing
import { Link, NavLink } from "react-router-dom";
// Reducers
import { logout } from "../../Redux/slices/authSlice/authSlice";
import { setSearchKey } from "../../Redux/slices/productSlice/productSlice";

const Header = () => {
  // Dispatch
  const dispatch = useDispatch();

  // Selectors
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const searchKey = useSelector((state) => state.product.searchKey);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="header">
      <div className="container">
        <div className="row d-flex justify-content-center align-items-center">
          <div className="col-12 col-lg-3">
            <div className="logo">
              <h1>
                <Link to="/" className="text-light">
                  LOGO
                </Link>
              </h1>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="nav-menu">
              <ul className="m-0 p-0">
                <li>
                  <NavLink to={"/"}>Home</NavLink>
                </li>
                <li>
                  <NavLink to={"/products"}>Products</NavLink>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-lg-4 text-end">
            <div className="d-flex justify-content-end align-items-center gap-3">
              <div className="search-area d-flex align-items-center gap-2">
                <input
                  type="text"
                  placeholder="Search products"
                  value={searchKey}
                  onChange={(e) => dispatch(setSearchKey(e.target.value))}
                />
              </div>
              <div className="login-signup">
                {isAuthenticated ? (
                  <Link
                    to={"/"}
                    className="btn btn-danger"
                    onClick={handleLogout}>
                    Logout
                  </Link>
                ) : (
                  <div className="d-flex gap-3">
                    <Link to={"/login"} className="btn btn-primary">
                      LogIn
                    </Link>
                    <Link to={"/signup"} className="btn btn-primary">
                      SignUp
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
