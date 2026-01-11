import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { doLogin } from "../../redux/feature/authenSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useHandleChange from "../../hooks/useHandleChange";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLogin = useSelector((state) => state.authen.isLogin);
  const { formData, handleChange } = useHandleChange({
    userName: "",
    password: "",
  });

  const handleLogin = () => {
    dispatch(doLogin(formData));
  };
  useEffect(() => {
    window.scrollTo(0, 0);
    if (isLogin) {
      toast.success("Login thành công!", {
        autoClose: 500,
      });
      navigate("/");
    }
  }, [isLogin]);
  return (
    <>
      <section className="">
        <div className="pt-20">
          <h2 className="text-3xl font-semibold text-center">Account</h2>
          <div className="container">
            <div className="max-w-xl mx-auto">
              <h2 className="font-semibold text-2xl">Sign in</h2>

              <form action="" className="mt-5">
                <div>
                  <input
                    name="email"
                    type="email"
                    onChange={handleChange}
                    className="mt-2 w-full h-[50px] border border-gray p-5 rounded-lg text-[14px]"
                    placeholder="Email*"
                  />
                  {/* <span className="mt-2 inline-block text-xs text-red-600">
                    Email or password invalid
                  </span> */}
                </div>

                <div className="mt-3">
                  <input
                    name="password"
                    type="password"
                    onChange={handleChange}
                    className="mt-2 w-full h-[50px] border border-gray p-5 rounded-lg text-[14px]"
                    placeholder="Password*"
                  />
                </div>

                <a
                  href="#none"
                  className="text-xs mt-5 mb-5 block hover:underline"
                >
                  Forgot password ?
                </a>
                <button
                  type="button"
                  onClick={handleLogin}
                  className="w-full uppercase h-[50px] bg-black text-white font-semibold text-sm px-4 flex-1 rounded-lg hover:bg hover:bg-white border hover:border-black hover:text-black transition-all"
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-12 pb-12"></section>
    </>
  );
};

export default Login;
