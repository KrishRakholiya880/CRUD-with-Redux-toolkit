import React from "react";
// CSS
import "./Signup.css";
// Routing
import { Link, useNavigate } from "react-router-dom";
// Formik validation
import { Field, Form, Formik } from "formik";
import { SignupSchema } from "../../Schema/SignupSchema";
// Signup API
import { signupAPI } from "../../httpService";

const Signup = () => {
  // Navigate
  const navigate = useNavigate();

  // Signup user
  const handleSignup = async (values, { resetForm }) => {
    try {
      const response = await fetch(signupAPI(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const resData = await response.json();

      if (!response.ok) {
        alert(resData.message || "Signup failed");
        return;
      }

      // ✅ Store tokens and user info
      localStorage.setItem("userData", JSON.stringify(resData.newUserDetail));

      resetForm();
      navigate("/login");
    } catch (err) {
      console.error("Signup Error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const initialValues = {
    name: "",
    email: "",
    password: "",
  };

  return (
    <div>
      <div className="d-flex justify-content-center align-items-center w-100 h-100vh">
        <Formik
          initialValues={initialValues}
          validationSchema={SignupSchema}
          onSubmit={handleSignup}>
          {({ errors, touched }) => (
            <div className="signup-form">
              <Form>
                <h3 className="text-center">Sign up</h3>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <Field
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Enter name"
                    autoComplete="off"
                  />
                  {errors.name && touched.name ? (
                    <p className="text-danger">{errors.name}</p>
                  ) : null}
                </div>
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
                  Sign up
                </button>
                <p className="mt-3">
                  Already a user? &nbsp;
                  <Link className="text-primary fw-bold" to="/login">
                    Login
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

export default Signup;
