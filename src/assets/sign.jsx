import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

let Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [success, setSuccess] = useState("");
  const [Err, setErr] = useState("");
  const navigate = useNavigate()
  const signin = async () => {
    try {
      await axios.post("http://localhost:3000/api/v1/user/register", {
        username,
        email,
        password,
      });
      setSuccess("User created successfully");
      setErr("");
      setTimeout(() => {
        navigate("/login");
      }, 500);

    } catch (err) {
      if (username.length <= 4) {
        setErr("Username must be at least 6 characters long");
      }else if (username.length > 10) {
        setErr("Username must be at max 10 characters long");
      } else if (err.response?.data) {
        setErr(err.response.data);
      } else {
        setErr(err.message);
      }
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="bg-gray-200 w-[400px] h-[400px] rounded-[40px] flex flex-col  justify-evenly items-center ">
        <div className="flex flex-col w-full px-12 gap-5">
          <input
            type="text"
            placeholder="Username"
            className="border-b-[1px] w-[300px] h-[40px] border-gray-300 outline-none font-medium"
            onChange={(e) => setUsername(e.target.value)}
          />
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
            onClick={signin}
          >
            Continue
          </button>
          <p>
            Already have an account?{" "}
            <Link to={`/Login`}>
              <span className="text-[#5433EB]">Login</span>
            </Link>
          </p>
          <div className="w-full h-[20px] flex justify-center ">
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

export default Signup;
