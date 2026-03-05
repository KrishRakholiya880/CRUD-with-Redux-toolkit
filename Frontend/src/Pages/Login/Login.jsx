import React from "react";
import { useDispatch } from "react-redux";
// CSS
import "./Login.css";
// Routing
import { Link, useNavigate } from "react-router-dom";
// Auth Reducer
import { loginUser } from "../../Redux/slices/authSlice/authSlice";
// Formik validation
import { Field, Form, Formik } from "formik";
import { LoginSchema } from "../../Schema/LoginSchema";
// Login API
import { loginAPI } from "../../httpService";

const Login = () => {
  // Navigate
  const navigate = useNavigate();
  // Dispatch
  const dispatch = useDispatch();

  // Authenticate user API
  const handleLogin = async (values, { resetForm }) => {
    try {
      const response = await fetch(loginAPI(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const resData = await response.json();

      if (!response.ok) {
        alert(resData.message || "Login failed");
        return;
      }

      localStorage.setItem("accessToken", resData.accessToken);
      localStorage.setItem("refreshToken", resData.refreshToken);

      // ✅ Read old user data from localStorage (saved during signup)
      const accessToken = localStorage.getItem("accessToken");
      const storedUser = JSON.parse(localStorage.getItem("userData"));

      // ✅ Dispatch it to Redux
      if (accessToken) {
        dispatch(loginUser(storedUser));
        resetForm();
        navigate("/");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const initialValues = {
    email: "",
    password: "",
  };

  return (
    <div>
      <div className="d-flex justify-content-center align-items-center w-100 h-100vh">
        <Formik
          initialValues={initialValues}
          validationSchema={LoginSchema}
          onSubmit={handleLogin}>
          {({ errors, touched }) => (
            <div className="signup-form">
              <Form>
                <h3 className="text-center">Log in</h3>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <Field
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder="Enter email"
                    autoComplete="off"
                  />
                  {errors.email && touched.email ? (
                    <p className="text-danger">{errors.email}</p>
                  ) : null}
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <Field
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    placeholder="Enter password"
                    autoComplete="off"
                  />
                  {errors.password && touched.password ? (
                    <p className="text-danger">{errors.password}</p>
                  ) : null}
                </div>

                <button type="submit" className="btn btn-primary">
                  Log in
                </button>
                <p className="mt-3">
                  New here? &nbsp;
                  <Link className="text-primary fw-bold" to="/signup">
                    Create a new account
                  </Link>
                </p>
              </Form>
            </div>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
