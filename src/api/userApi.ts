import axiosInstance from "./axiosInstance";

//signup api endpoint
export const signUpUser = async (formSignUp: {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  const response = await axiosInstance.post("/users", {
    user: {
      username: formSignUp.username,
      email: formSignUp.email,
      password: formSignUp.password,
      password_confirmation: formSignUp.confirmPassword,
    },
  });
  return response.data;
};

//login api endpoint
export const signInUser = async (formLogin: {
  email: string;
  password: string;
}) => {
  const response = await axiosInstance.post("/users/sign_in", {
    user: {
      email: formLogin.email,
      password: formLogin.password,
    },
  });

  return response.data.user;
};

//logout api endpoint
export const logoutUser = async () => {
  const response = await axiosInstance.delete("/users/sign_out");
  return response.data;
};
