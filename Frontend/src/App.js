import { useEffect } from "react";
import { useDispatch } from "react-redux";
// CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
// Routing
import { Route, Routes } from "react-router-dom";

// Components
import Header from "./Components/Header/Header";
// Pages
import Home from "./Pages/Home/Home";
import Products from "./Pages/Products/Products";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Signup from "./Pages/Signup/Signup";
import Login from "./Pages/Login/Login";
// Reducers
import { loginUser } from "./Redux/slices/authSlice/authSlice";

function App() {
  // Dispatch
  const dispatch = useDispatch();

  useEffect(() => {
    const savedUser = localStorage.getItem("accessToken");
    if (savedUser) {
      dispatch(loginUser(savedUser));
    }
  }, [dispatch]);

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
