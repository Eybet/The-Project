import { Search } from "lucide-react";
import data from "../assets/data";
import Nav from "./Nav";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MatrixBackground from "./AnimatedBack";

let Explore = ({ hidden, onCategoryClick }) => {
  return (
    <div
      className={`w-full h-fit py-8 md:h-[260px] bg-white absolute flex flex-col md:flex-row justify-center items-center ${hidden} gap-4 md:gap-20 z-3`}
    >
      <div
        className="w-[80%] md:w-[200px] flex items-center justify-center h-[60px] md:h-[100px] rounded-[15px] md:rounded-[20px] text-white font-bold text-lg md:text-2xl bg-[#5433EB] cursor-pointer"
        onClick={() => onCategoryClick("IPhones")}
      >
        <h1>IPHONES</h1>
      </div>
      <div
        className="w-[80%] md:w-[200px] flex items-center justify-center h-[60px] md:h-[100px] rounded-[15px] md:rounded-[20px] text-white font-bold text-lg md:text-2xl bg-[#5433EB] cursor-pointer"
        onClick={() => onCategoryClick("Airpods")}
      >
        <h1>AIRPODS</h1>
      </div>
      <div
        className="w-[80%] md:w-[200px] flex items-center justify-center h-[60px] md:h-[100px] rounded-[15px] md:rounded-[20px] text-white font-bold text-lg md:text-2xl bg-[#5433EB] cursor-pointer"
        onClick={() => onCategoryClick("Mac")}
      >
        <h1>MACKBOOKS</h1>
      </div>
    </div>
  );
};

let Product = ({ fata }) => {
  return (
    <Link to={`/Product/${fata.id}`}>
      <div className="w-[140px] md:w-[180px] h-[200px] md:h-[260px] bg-gray-200 rounded-[15px] md:rounded-[20px] flex flex-col items-center justify-center gap-4 md:gap-6 duration-[0.3s] hover:gap-2 cursor-pointer">
        <img
          src={fata.image}
          alt=""
          className="rounded-t-[15px] md:rounded-t-[20px] h-[100px] md:h-[150px] duration-[0.3s] hover:h-[120px] md:hover:h-[170px]"
        />
        <div className="w-[80%] flex flex-col gap-1">
          <h2 className="font-bold text-[16px] md:text-[20px]">{fata.title}</h2>
          <span className="text-[14px] md:text-[16px]">{fata.price + "$"}</span>
        </div>
      </div>
    </Link>
  );
};

let SSearch = ({ sdata }) => {
  return (
    <Link to={`/Product/${sdata.id}`}>
      <div className="flex items-center gap-3 cursor-pointer ">
        <img
          src={`${sdata.image}`}
          alt=""
          className="h-[50px] duration-[0.6s] hover:h-[60px] "
        />
        <h1>{sdata.title}</h1>
      </div>
    </Link>
  );
};

let Home = () => {
  const [query, setQuery] = useState("all");
  const [hid, setHid] = useState("hidden");
  const [hidden, setHide] = useState("hidden");
  const [sdata, setSdata] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(data);
  // const navigate = useNavigate()

  //  useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     navigate("/login");
  //   }
  // }, [navigate]);

  const handleCategoryClick = (category) => {
    if (category === "all") {
      setFilteredProducts(data);
    } else {
      const filtered = data.filter((item) => item.Cat === category);
      setFilteredProducts(filtered);
    }
    setHide("hidden");
  };

  useEffect(() => {
    const searcheddata = data.filter(
      (item) =>
        item.title.toLowerCase() === query.toLowerCase() ||
        item.title.toLowerCase().includes(query.toLowerCase())
    );

    if (query === "all" || query === "") {
      setSdata([]);
      setHid("hidden");
    } else if (searcheddata.length > 0) {
      setSdata(searcheddata);
      setHid("");
    } else {
      setSdata([]);
      setHid("hidden");
    }
  }, [query]);
  return (
    <>
      <Nav hidden={hidden} setHide={setHide} />
      <div className=" w-full h-fit flex flex-col items-center gap-8 md:gap-13 relative ">
        <Explore hidden={hidden} onCategoryClick={handleCategoryClick} />

        <div className="flex flex-col items-center h-fit md:h-[900px]  w-full py-20 md:py-[200px] gap-8 md:gap-15  relative z-2 ">
          <h1 className="text-white text-[50px] md:text-[60px] font-semibold [text-shadow:_7px_0px_8px_rgba(64,64,64,0.68)] text-center">
            AppleShop
          </h1>

          <div className="flex flex-col bg-white gap-3 h-fit  rounded-[20px] md:rounded-[40px] border-[3px] md:border-[5px] border-[#5433EB] py-2 absolute top-[200px] md:top-[350px] shadow-[0px_0px_20px_5px_rgba(66,_220,_219,_0.5)] w-[90%] md:w-[530px]">
            <div className="flex px-4 md:px-6  w-full gap-3 h-[50px] md:h-[50px] items-center  ">
              <i className="flex items-center justify-center ">
                <Search className="text-[#5433EB]" />
              </i>
              <input
                type="text"
                onChange={(e) => setQuery(e.target.value.trim().toLowerCase())}
                className="w-[100%] h-[50px] md:h-[60px] text-[16px] md:text-[18px] rounded-[40px] outline-none "
              />
            </div>
            <div className={`w-full h-fit px-4 md:px-6 ${hid}`}>
              {sdata.map((sdata) => (
                <SSearch sdata={sdata} />
              ))}
            </div>
          </div>
          <MatrixBackground />
        </div>

        <div className="w-full flex justify-center flex-col items-center gap-8 md:gap-15 px-4">
          <h1 className="font-bold text-[28px] md:text-[35px]">Products</h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 w-full max-w-7xl h-fit place-items-center gap-3 md:gap-x-5 md:gap-y-5">
            {filteredProducts.map((data) => (
              <Product fata={data} />
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Home;