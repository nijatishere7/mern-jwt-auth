// CSS
import "./App.css";

// Icons
import {
  FaUser,
  FaLock,
  FaGoogle,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";

// Hooks
import { useState } from "react";

// Toast
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

// Swal
import Swal from "sweetalert2";

export const App = () => {
  const [active, setActive] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      localStorage.setItem("token", data.token);
      toast.success("Login successful");
      setLoginData({
        email: "",
        password: "",
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      localStorage.setItem("token", data.token);
      Swal.fire({
        title: "Success!",
        text: "Registration completed successfully",
        icon: "success",
        confirmButtonColor: "#7494ec",
      });
      setActive(false);
      setRegisterData({
        name: "",
        email: "",
        password: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-88 sm:w-150 md:w-180 lg:w-212.5 h-120 sm:h-137.5 bg-white rounded-[30px] shadow-2xl m-5 overflow-hidden">
      <div
        className={`absolute sm:w-1/2 w-full h-full flex items-center text-center text-[#333] bg-white z-1 p-10 login transition-transform 
        duration-1200 ease-in-out
        ${
          active
            ? "translate-x-1/2 opacity-0"
            : "sm:translate-x-full translate-x-0 z-2 opacity-100"
        }`}
      >
        <form onSubmit={handleLogin} className="w-full">
          <h1 className="text-[36px] font-semibold -my-2.5">Login</h1>
          <div className="relative sm:my-5 my-7.5">
            <input
              className="w-full placeholder:text-[#888] placeholder:font-normal py-2.5 sm:py-3.25 pr-12.5 pl-5 bg-gray-100 rounded-lg border-none 
              outline-none text-[16px] text-[#333] font-medium placeholder:text-[14px] sm:placeholder:text-base"
              type="email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              required
              placeholder="Email"
            ></input>
            <FaUser className="absolute right-5 top-1/2 -translate-y-1/2 text-[20px] text-[#888]" />
          </div>
          <div className="relative my-5 sm:my-7.5">
            <input
              className="w-full placeholder:text-[#888] placeholder:font-normal py-2.5 sm:py-3.25 pr-12.5 pl-5 bg-gray-100 rounded-lg border-none 
              outline-none text-[16px] text-[#333] font-medium placeholder:text-[14px] sm:placeholder:text-base"
              type="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
              placeholder="Password"
            ></input>
            <FaLock className="absolute right-5 top-1/2 -translate-y-1/2 text-[20px] text-[#888]" />
          </div>
          <div className="my-2 sm:my-4">
            <a
              className="text-[13px] sm:text-[14.5px] text-[#333] transition-all duration-200 hover:underline hover:text-[#7494ec]"
              href="#"
            >
              Forgot password?
            </a>
          </div>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <button
            type="submit"
            className="w-full h-10 sm:h-12 bg-[#7494ec] hover:bg-blue-400 transition-all duration-200 rounded-lg border-none cursor-pointer
            text-[16px] text-white font-semibold shadow-2xl"
          >
            Login
          </button>
          <p className="text-[13px] sm:text-[14.5px] my-3.75">
            or login with social platforms
          </p>
          <div className="flex items-center justify-center">
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 transition-all 
              duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaGoogle />
            </a>
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 transition-all 
              duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaFacebook />
            </a>
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 transition-all 
              duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaGithub />
            </a>
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 transition-all
              duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaLinkedin />
            </a>
          </div>
          <div className="mt-4 sm:hidden">
            <p className="text-[14px] text-[#333]">
              Don't have an account?{" "}
              <span
                onClick={() => setActive(true)}
                className="text-[#7494ec] font-semibold cursor-pointer underline"
              >
                Register
              </span>
            </p>
          </div>
        </form>
      </div>

      <div
        className={`absolute sm:w-1/2 w-full h-full flex items-center text-center text-[#333] p-10 z-1 register transition-transform 
        duration-1200 ease-in-out
        ${
          active
            ? "translate-x-0 z-2 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <form onSubmit={handleRegister} className="w-full">
          <h1 className="text-[30px] font-semibold sm:text-[36px] -my-1 sm:-my-2.5">
            Registration
          </h1>
          <div className="relative my-5 sm:my-7.5">
            <input
              className="w-full placeholder:text-[#888] placeholder:font-normal py-2.5 sm:py-3.25 pr-12.5 pl-5 bg-gray-100 rounded-lg 
              border-none outline-none text-[16px] text-[#333] font-medium placeholder:text-[14px] sm:placeholder:text-base"
              type="text"
              value={registerData.name}
              onChange={(e) =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
              required
              placeholder="Username"
            ></input>
            <FaUser className="absolute right-5 top-1/2 -translate-y-1/2 text-[20px] text-[#888]" />
          </div>
          <div className="relative my-5 sm:my-7.5">
            <input
              className="w-full placeholder:text-[#888] placeholder:font-normal py-2.5 sm:py-3.25 pr-12.5 pl-5 bg-gray-100 rounded-lg 
              border-none outline-none text-[16px] text-[#333] font-medium placeholder:text-[14px] sm:placeholder:text-base"
              type="email"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              required
              placeholder="Email"
            ></input>
            <FaEnvelope className="absolute right-5 top-1/2 -translate-y-1/2 text-[20px] text-[#888]" />
          </div>
          <div className="relative my-5 sm:my-7.5">
            <input
              className="w-full placeholder:text-[#888] placeholder:font-normal py-2.5 sm:py-3.25 pr-12.5 pl-5 bg-gray-100 rounded-lg
              border-none outline-none text-[16px] text-[#333] font-medium placeholder:text-[14px] sm:placeholder:text-base"
              type="password"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              required
              placeholder="Password"
            ></input>
            <FaLock className="absolute right-5 top-1/2 -translate-y-1/2 text-[20px] text-[#888]" />
          </div>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <button
            type="submit"
            className="w-full sm:h-12 h-10 bg-[#7494ec] hover:bg-blue-400 transition-all duration-200 rounded-lg border-none
            cursor-pointer text-[16px] text-white font-semibold shadow-2xl"
          >
            Register
          </button>
          <p className="text-[13px] my-3.75 sm:text-[14.5px]">
            or register with social platforms
          </p>
          <div className="flex justify-center items-center">
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100
              transition-all duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaGoogle />
            </a>
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 
              transition-all duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaFacebook />
            </a>
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 
              transition-all duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaGithub />
            </a>
            <a
              className="inline-flex p-1.5 sm:p-2.5 border-2 solid border-[#ccc] hover:text-[#7494ec] hover:bg-gray-100 
              transition-all duration-200 rounded-lg text-2xl text-[#333] mx-2"
              href="#"
            >
              <FaLinkedin />
            </a>
          </div>
          <div className="mt-4 sm:hidden">
            <p className="text-[14px] text-[#333]">
              Already have an account?{" "}
              <span
                onClick={() => setActive(false)}
                className="text-[#7494ec] font-semibold cursor-pointer underline"
              >
                Login
              </span>
            </p>
          </div>
        </form>
      </div>

      <div
        className={`absolute w-full h-full hidden sm:block transition-transform before:left-[-250%] ease-in-out duration-1000 before:content-['']
        before:absolute before:h-full before:w-[300%] before:bg-[#7494ec] before:rounded-[150px] before:z-2 before:transition-transform 
        before:duration-1200
        ${active ? "before:translate-x-full" : "before:translate-x-0"}`}
      >
        <div
          className={`absolute w-1/2 h-full text-white flex flex-col justify-center items-center z-2 toggle-left transition-transform
          duration-1400 ease-in-out
        ${active ? "-translate-x-full" : "translate-x-0"}`}
        >
          <h1 className="text-3xl pb-4 md:text-4xl md:pb-6 font-semibold">
            Hello, Welcome!
          </h1>
          <p className="mb-5">Don't have an account?</p>
          <button
            onClick={() => setActive(true)}
            className="md:w-40 md:h-11.5 bg-transparent border-2 solid text-[16px] hover:bg-white hover:text-[#7494ec] transition-all
            duration-300 cursor-pointer h-9 w-32 text-white font-semibold border-white rounded-lg"
          >
            Register
          </button>
        </div>
        <div
          className={`absolute w-1/2 h-full text-white flex flex-col justify-center items-center z-2 toggle-right transition-transform
          duration-1400 ease-in-out
        ${active ? "translate-x-full" : "translate-x-200"}`}
        >
          <h1 className="text-3xl pb-4 md:text-4xl md:pb-6 font-semibold">
            Welcome Back!
          </h1>
          <p className="mb-5">Already have an account?</p>
          <button
            onClick={() => setActive(false)}
            className="md:w-40 md:h-11.5 h-9 w-32 bg-transparent border-2 solid text-[16px] hover:bg-white hover:text-[#7494ec] transition-all
            duration-300 cursor-pointer text-white font-semibold border-white rounded-lg"
          >
            Login
          </button>
        </div>
      </div>
      <Toaster position="top-center" />
    </div>
  );
};
