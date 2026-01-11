import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
  userName: localStorage.getItem("userName"),
  isLogin:
    localStorage.getItem("userName") === null &&
    localStorage.getItem("userName") === "" &&
    localStorage.getItem("userName") === undefined,
};

export const authenSlice = createSlice({
  name: "authenSlice",
  initialState,
  reducers: {
    doLogin: (state, action) => {
      const { email, password } = action.payload;
      if (email === "tungnt2k4yyy@gmail.com" && password === "1234") {
        const userName = email.split("@")[0];
        localStorage.setItem("userName", userName);
        return {
          ...state,
          userName: userName,
          isLogin: true,
        };
      } else {
        toast.error("Login failed, wrong password or username!", {
          autoClose: 500,
        });
        return {
          ...state,
          userName: "",
          isLogin: false,
        };
      }
    },
    doLogout: (state, action) => {
      localStorage.removeItem("userName");
      return {
        ...state,
        userName: "",
        isLogin: false,
      };
    },
  },
});

export const { doLogin, doLogout } = authenSlice.actions;
export default authenSlice.reducer;
