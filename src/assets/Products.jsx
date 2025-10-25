import { useEffect, useState } from "react";
import data from "../assets/data";
import { useParams } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import axios from "axios";

let Products = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [price, setPrice] = useState();
  const [success, setSuccess] = useState("");
  const [Err, setErr] = useState("");

  useEffect(() => {
    const P = data.find((item) => item.id === +id);
    setProduct(P);

    if (product) {
      setPrice(product.price);
    }
  }, [product]);

  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:3000/api/v1/cart/add",
        { productId: id.toString() },
        {
          headers: {
            "x-auth-token": token,
          },
        }
      );
      setSuccess("Item have been Added");
    } catch (err) {
      if (err.response?.data) {
        setErr(err.response.data);
      } else {
        setErr("Failed To add");
      }
      setSuccess("");
      console.error("Add to cart error:", err);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center min-h-screen px-4 md:px-[20px] justify-center py-8 md:py-0">
      <div className="flex items-center mb-8 md:mb-0">
        <img
          src={product.image}
          alt="product-image"
          className="h-[300px] md:h-[500px] lg:h-[800px]"
        />
      </div>
      <div className="w-full md:w-[600px] h-fit md:h-[700px] flex flex-col justify-center items-center gap-3">
        <div className="w-full md:w-[400px] h-fit md:h-[200px] px-3 flex flex-col justify-center gap-2">
          <h1 className="text-2xl font-bold">{product.title?.toUpperCase()}</h1>
          <span className="text-[20px] font-bold text-[#5433EB] px-1">
            {price + "$"}
          </span>
          <div className=" my-[26px] flex flex-col gap-3">
            {product.stockage && (
              <div className="flex flex-col gap-4">
                <h2 className="font-semibold text-[20px]">Storage</h2>
                <div className="flex gap-4 md:gap-10">
                  <button
                    className="w-[59px] h-[35px] rounded-[10px] focus:border-[1.7px] cursor-pointer hover:border-[1px] bg-gray-200 font-semibold"
                    onClick={() => setPrice(product.price)}
                  >
                    {product.stockage[0]}
                  </button>
                  <button
                    className="w-[59px] h-[35px] rounded-[10px] focus:border-[1.7px] cursor-pointer hover:border-[1px] bg-gray-200 font-semibold"
                    onClick={() => setPrice(+product.price + 40)}
                  >
                    {product.stockage[1]}
                  </button>
                  <button
                    className="w-[59px] h-[35px] rounded-[10px] focus:border-[1.7px] cursor-pointer hover:border-[1px] bg-gray-200 font-semibold "
                    onClick={() => setPrice(+product.price + 70)}
                  >
                    {product.stockage[2]}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <button
          className="duration-[0.6s] w-full md:w-[400px] h-[50px] rounded-[40px] bg-gray-400 text-white cursor-pointer font-semibold text-lg md:text-xl hover:bg-[#5433EB] hover:text-xl flex items-center justify-center gap-2"
          onClick={addToCart}
        >
          Add to Cart <ShoppingCart size={"25px"} />
        </button>
        {success && (
          <p className="text-green-500 text-[14px] font-medium ">{success}</p>
        )}
        {Err && <p className="text-red-500 text-[14px] font-medium ">{Err}</p>}
        <p className="my-[18px] flex flex-col gap-1 text-[14px] w-full md:w-[400px]">
          <span className="font-semibold text-[17px]">Description </span>
          {product.desc}
        </p>
      </div>
    </div>
  );
};

export default Products;
