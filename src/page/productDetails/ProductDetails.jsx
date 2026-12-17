import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./productDetails.css";
import SlidProdut from "../../components/slideProduts/SlidProdut";
import ProductDetailsLoding from "./ProductDetailsLoding";
import SlidProdutLoding from "../../components/slideProduts/SlidProdutLoding";
import { useSelector } from "react-redux";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import ProductDetailsItem from "./productDetailsItem";
import ProductDetailsImg from "./productDetailsImg";
import PageTransition from "../../components/pageTransition";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelated, setLoadingRelated] = useState(true);
  const isInCart = useSelector((state) =>
    state.cart.items.some((item) => item.id === product?.id),
  );
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          setProduct(null);
          return;
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.products);
      })
      .catch((error) =>
        console.error("Error fetching related products:", error),
      )
      .finally(() => {
        setLoadingRelated(false);
      });
  }, [product?.category]);

  if (loading) {
    return (
      <>
        <ProductDetailsLoding />
        <SlidProdutLoding />
      </>
    );
  }
  if (!product)
    return (
      <p style={{ fontSize: "25px", marginTop: "150px" }}>المنتج غير موجود</p>
    );
  return (
    <PageTransition key={id}>
      <>
        <div className="item_details">
          <div className={`container ${isInCart ? "in-cart" : ""}`}>
            <span className="status_cart">
              <IoCheckmarkCircleSharp />
              in Cart
            </span>
            <ProductDetailsImg product={product} />
            <ProductDetailsItem product={product} />
          </div>
        </div>
        {loadingRelated ? (
          <SlidProdutLoding />
        ) : (
          <SlidProdut
            key={product.category}
            data={relatedProducts}
            title={`Related Products in ${product.category.replace("-", " ")}`}
          />
        )}
      </>
    </PageTransition>
  );
}
