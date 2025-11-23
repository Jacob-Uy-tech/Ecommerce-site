import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Singleproduct() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({});
  const { id } = useParams();

  async function fetchProducts() {
    const data = await fetch("http://localhost:8000/products");
    const products = await data.json();
    console.log("ppp", products);
    setProducts(products);
  }
  useEffect(() => {
    // Fetch products from the mock server
    if (products?.length < 1) fetchProducts();
  }, [products, id]);

  useEffect(() => {
    if (products?.length > 0) {
      const found = products?.find((p) => parseInt(p?.id) === parseInt(id));
      console.log(product);
      setProduct(found);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  return (
    <div>
      <p className="text-center font-bold text-2xl  my-10">Add To Cart</p>
      <div>
        <img src={product?.image} alt="" />
      </div>{" "}
    </div>
  );
}

export default Singleproduct;
