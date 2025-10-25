import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 w-full text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-[#5433EB]">
              AppleShop
            </h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Discover the latest innovation in technology with our premium
              collection of iPhones, AirPods, and MacBooks. Experience the Apple
              ecosystem at its finest.
            </p>
            <div className="flex space-x-4">
              <a href="https://discord.com/users/eybet" className="w-10 h-10 bg-[#5433EB] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#4529d4] transition-colors">
                <img src="./discord.png" alt="" className="h-[40px]" />
              </a>
              <a href="https://github.com/Eybet" className="w-10 h-10 bg-[#5433EB] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#4529d4] transition-colors">
                <img src="./github.png" alt="" className="h-[40px]" />
              </a>
              <a href="https://t.me/ItsEybet" className="w-10 h-10 bg-[#5433EB] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#4529d4] transition-colors">
                <img src="./telegram.png" alt="" className="h-[40px]" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#5433EB]">
              Products
            </h4>
            <ul className="space-y-2">
              <li>iPhones</li>
              <li>AirPods</li>
              <li>MacBooks</li>
              <li>All Products</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#5433EB]">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/Contact"
                  className="text-white hover:text-gray-400 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>Shipping Info</li>
              <li>Returns</li>
              <li>FAQ</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 AppleShop. All rights reserved.
          </div>

          <div className="flex space-x-6 text-sm">
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
