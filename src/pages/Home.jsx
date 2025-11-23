import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FaHeart } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LinesEllipsis from "react-lines-ellipsis";
import Layout from "../Shared/Layout/Layout";

function Home() {
  const [showMore, setShowMore] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products from the mock server
    async function fetchProducts() {
      const data = await fetch("http://localhost:8000/products");
      const products = await data.json();
      setProducts(products);
      console.log(products);  
    }
    fetchProducts();
  }, []);

  return (
    <Layout>
      <div className="bg-black min-h-screen p-3 text-white ">
        <div className="flex flex-col items-center ">
          <div className="  my-8 relative ">
            <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent to-black"></div>
            <div className="border-white rounded-full border-[1px] p-2">
              <p className="relative z-10">New spring collectiom 2025</p>
            </div>
          </div>
          <div>
            <h1 className="text-6xl text-center ">
              Where style meets expression, trends <br />
              inspire, and fashion thrives.
            </h1>
          </div>
          <div className="my-6  w-1/2">
            <p className="text-center ">
              step into a fashion haven where the latest trends meet your unique
              style aspirations. Redefine your wardrobe with Desober today!
            </p>
          </div>
          <div>
            <button className="bg-white text-black p-2 rounded-full flex items-center gap-2 mt-4">
              New collection
              <FaArrowRight />
            </button>
          </div>
        </div>
        <div className="my-8 ">
          <Swiper
            className=" h-96 w-full"
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={20}
            speed={900} // Slide transition speed (ms)
            direction="horizontal" // or "vertical"
            loop={true} // Loop slides
            autoplay={{
              delay: 2500, // Time between slides (ms)
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: {
                // small phones
                slidesPerView: 1,
              },
              640: {
                // tablets
                slidesPerView: 3,
              },
              1024: {
                // desktops
                slidesPerView: 5,
              },
            }}
            navigation
            // pagination={{ clickable: true }}
          >
            {products.map((product) => (
              <SwiperSlide className="w-full" key={product.id}>
                <Link to={`/singleproduct/${product.id}`}>
                  <img
                    className=" w-full h-full object-cover rounded-t-full "
                    src={product.image}
                    alt={product.name}
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <section className="bg-white text-black  pt-20 pb-10 ">
          <p className="text-4xl text-center font-bold ">Best Selling</p>
          <p className="text-center font-bold ">
            Stay cozy and stylish with our exclusive collection of best-selling
            hoodies!
          </p>
          <div className="grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-10 mb-5  px-4 lg:px-20 ">
            {showMore === false ? (
              <>
                {products
                  .filter((product) => product.bestSeller)
                  .slice(0, 3) // show only 3
                  .map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 hover:shadow-2xl p-4 "
                    >
                      <Link to={`/singleproduct/${product.id}`}>
                        <img
                          className="w-full aspect-square object-cover rounded-lg"
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

                      <div className="px-4 ">
                        <p className="font-extrabold">{product.name}</p>
                        <p className="my-3 line-clamp-1">
                          {product.description}
                        </p>

                        <span className="flex items-center justify-between">
                          <span className="bg-black text-white p-2 rounded-md">
                            {product.price}
                          </span>

                          <span className="flex gap-4 text-2xl hover:cursor-pointer">
                            <span className="bg-black border text-white border-black shadow-lg p-2 rounded-full hover:bg-white hover:text-black">
                              <FaHeart />
                            </span>

                            <span className="bg-black border text-white border-black shadow-lg p-2 rounded-full hover:bg-white hover:text-black">
                              <FaCartPlus />
                            </span>
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
              </>
            ) : (
              <>
                {products
                  .filter((product) => product.bestSeller)
                  .map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 hover:shadow-2xl p-4"
                    >
                      <Link to={`/singleproduct/${product.id}`}>
                        <img
                          className="w-full aspect-square object-cover rounded-lg"
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

                      <div className="px-4">
                        <p className="font-extrabold">{product.name}</p>
                        <p className="my-3 line-clamp-1">
                          {product.description}
                        </p>

                        <span className="flex items-center justify-between">
                          <span className="bg-black text-white p-2 rounded-md">
                            {product.price}
                          </span>

                          <span className="flex gap-4 text-2xl hover:cursor-pointer">
                            <span className="bg-black border text-white border-black shadow-lg p-2 rounded-full hover:bg-white hover:text-black">
                              <FaHeart />
                            </span>

                            <span className="bg-black border text-white border-black shadow-lg p-2 rounded-full hover:bg-white hover:text-black">
                              <FaCartPlus />
                            </span>
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
              </>
            )}
          </div>
          <div className="my-12">
            <button
              onClick={() => setShowMore(!showMore)}
              className="bg-white text-black p-2 rounded-lg flex items-center gap-2 mt-4 border-2 border-black shadow-lg mx-auto my-10  "
            >
              {showMore === false ? "Show More " : "Show Less"}
              <FaArrowRight />
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default Home;
