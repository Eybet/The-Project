import { MessageCircle, ShoppingCart, User, LogOut } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

let Nav = ({ hidden, setHide }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setShowDropdown(false);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <div className="bg-white h-[73px] px-4 md:px-8 w-full flex items-center justify-between">
      <div className="flex items-center gap-4 md:gap-8 h-full text-[15px] md:text-[17px] text-gray-500 font-[500] px-2 justify-center w-[120px] md:w-[140px]">
        <Link to={`/`}>
          <span className="cursor-pointer">Home</span>
        </Link>
        <span
          className="cursor-pointer"
          onClick={() =>
            hidden === "hidden" ? setHide("") : setHide("hidden")
          }
        >
          Explore
        </span>
      </div>
      <div className="flex gap-3 md:gap-5 items-center">
        <Link to={`/Cart`}>
          <i className="h-[35px] rounded-[30px] w-[46px] bg-gray-200 cursor-pointer flex items-center justify-center ">
            {" "}
            <ShoppingCart size={"22px"} />{" "}
          </i>
        </Link>
        <Link to={`/Contact`}>
          <i className="h-[35px] rounded-[30px] w-[46px] bg-gray-200 cursor-pointer flex items-center justify-center">
            <MessageCircle size={"22px"} />
          </i>
        </Link>
        {isLoggedIn ? (
          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-100"
              onClick={toggleDropdown}
            >
              <i className="h-[35px] rounded-[30px] w-[35px] bg-[#5433EB] cursor-pointer flex items-center justify-center">
                <User size={"18px"} color="white" />
              </i>
              <span className="text-gray-700 font-medium hidden md:block">
                {user.username || "User"}
              </span>
            </div>

            
            {showDropdown && (
              <div className="absolute right-0 top-12 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="py-1">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <LogOut size={18} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <Link to={`/Signup`}>
            <button className="border-1 cursor-pointer h-[36px] w-[88px] rounded-[10px] border-gray-300 ">
              Sign In
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Nav;