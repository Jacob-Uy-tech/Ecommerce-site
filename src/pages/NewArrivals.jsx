import React, { useEffect, useState } from "react";
import Layout from "../Shared/Layout/Layout";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCartPlus, FaHeart } from "react-icons/fa6";

function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      const data = await fetch("http://localhost:8000/products");
      const product = await data.json();
      setProducts(product);
    }
    fetchProducts();
  }, []);
  return (
    <Layout>
      <div className="my-10">
        <div className="text-center ">
          <p className="font-extrabold text-3xl">New Arrivals</p>
          <p>
            Stay cozy and stylish with our exclusive collections of best selling
            Hoodies
          </p>
        </div>
        <div className="grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 px-4 lg:px-20 mt-10 mb-5 ">
          {showMore === false ? (
            <>
              {products
                .filter((product) => product.newArrival === true)
                .slice(0, 3)
                .map((product) => (
                  <div
                    key={product.id}
                    className=" w-full p-4 hover:shadow-2xl"
                  >
                    <Link to={`/singleproduct/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                    </Link>
                    <p className="mt-5 font-semibold">{product.name}</p>
                    <p className="line-clamp-1 my-5">{product.description}</p>
                    <div className="text-2xl flex items-center justify-between">
                      <span className=" bg-black rounded-lg text-white p-2 ">
                        {product.price}
                      </span>
                      <div className="flex gap-2">
                        <span className=" bg-black rounded-full text-white p-2 hover:cursor-pointer hover:border-2 border-black  hover:bg-white hover:text-black">
                          <FaHeart />
                        </span>
                        <span className=" bg-black rounded-full text-white p-2 hover:cursor-pointer hover:bg-white hover:text-black hover: border-2 border-black">
                          <FaCartPlus />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </>
          ) : (
            <>
              {" "}
              {products
                .filter((product) => product.newArrival === true)
                .map((product) => (
                  <div key={product.id} className="p-4 hover:shadow-2xl">
                    <Link to={`/singleproduct/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                    </Link>
                    <p className="mt-5 font-semibold">{product.name}</p>
                    <p className="line-clamp-1 my-5">{product.description}</p>
                    <div className="text-2xl flex items-center justify-between">
                      <span className=" bg-black rounded-lg text-white p-2 ">
                        {product.price}
                      </span>
                      <div className="flex gap-2">
                        <span className=" bg-black rounded-full text-white p-2 hover:cursor-pointer hover:border-2 border-black  hover:bg-white hover:text-black">
                          <FaHeart />
                        </span>
                        <span className=" bg-black rounded-full text-white p-2 hover:cursor-pointer hover:bg-white hover:text-black hover: border-2 border-black">
                          <FaCartPlus />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </>
          )}
        </div>

        <button
          className="flex items-center border-black border-2 rounded-md p-2 mx-auto gap-x-2"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore === false ? "Show More" : "Show Less"}
          <FaArrowRight />
        </button>
      </div>
    </Layout>
  );
}

export default NewArrivals;
