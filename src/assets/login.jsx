import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

let Login = () => {
  const [success, setSuccess] = useState("");
  const [Err, setErr] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const response = await axios.post("http://localhost:3000/api/v1/user/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("user", JSON.stringify(response.data));

      setSuccess("Login Successful");
      setErr("");
      setTimeout(() => {
        navigate("/");
      }, 500);
    } catch (err) {
      if (err.response?.data) {
        setErr(err.response.data);
      } else {
        setErr(err.message);
      }

      setSuccess("");
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="bg-gray-200 w-[400px] h-[400px] rounded-[40px] flex flex-col  justify-evenly items-center ">
        <div className="flex flex-col w-full px-12 gap-7">
          <input
            type="email"
            placeholder="Email"
            className="border-b-[1px] w-[300px] h-[40px] border-gray-300 outline-none font-medium"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="border-b-[1px] w-[300px] h-[40px] border-gray-300 outline-none font-medium"
            onChange={(e) => setPass(e.target.value)}
          />
        </div>
        <div className="flex items-center flex-col gap-3">
          <button
            className="w-[120px] h-[37px] bg-[#5433EB] rounded-xl text-white cursor-pointer "
            onClick={login}
          >
            Continue
          </button>
          <p>
            Don't have an account?{" "}
            <Link to={`/Signup`}>
              <span className="text-[#5433EB]">Signup</span>
            </Link>
          </p>
          <div className="w-full h-[10px] flex justify-center ">
            {success && (
              <p className="text-green-500 text-[13px] font-medium ">
                {success}
              </p>
            )}
            {Err && (
              <p className="text-red-500 text-[12px] font-medium ">{Err}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
