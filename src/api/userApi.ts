import axios from "axios";
import axiosInstance from "./axiosInstance";

//signup api endpoint
export const signUpUser = async (formSignUp: {
  username: string;
  email: any;
  password: any;
  confirmPassword: any;
}) => {
  try {
    const response = await axios.post("http://localhost:3000/api/users", {
      user: {
        username: formSignUp.username,
        email: formSignUp.email,
        password: formSignUp.password,
        password_confirmation: formSignUp.confirmPassword,
      },
    });
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

//login api endpoint
export const signInUser = async (formLogin: { email: any; password: any }) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/users/sign_in",
      {
        user: {
          email: formLogin.email,
          password: formLogin.password,
        },
      },
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

//logout api endpoint
export const logoutUser = async () => {
  try {
    const response = await axiosInstance.delete("users/sign_out");
    return response.data;
  } catch (err) {
    console.log(err);
  }
};
