const BASE_URL = "http://localhost:5000/api/auth";

export const signupAPI = () => {
  return `${BASE_URL}/registration/custom-validation`;
};
export const loginAPI = () => {
  return `${BASE_URL}/login/custom-validation`;
};
