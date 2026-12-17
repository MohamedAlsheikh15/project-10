import HeroSlider from "../../components/HeroSlider";
import PageTransition from "../../components/pageTransition";
import { useGetProductsByCategoryQuery } from "../../components/store/productsApi";
import SlidProdut from "../../components/slideProduts/SlidProdut";
import SlidProdutLoding from "../../components/slideProduts/SlidProdutLoding";
import "./home.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
export const categories = [
  // "beauty",
  // "fragrances",
  // "furniture",
  // "groceries",
  // "home-decoration",
  // "kitchen-accessories",
  "laptops",
  // "mens-shirts",
  // "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  // "motorcycle",
  // "skin-care",
  "smartphones",
  // "sports-accessories",
  "sunglasses",
  "tablets",
  // "tops",
  // "vehicle",
  // "womens-bags",
  // "womens-dresses",
  // "womens-jewellery",
  // "womens-shoes",
  "womens-watches",
];

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#products") {
      const timer = setTimeout(() => {
        const productsSection = document.getElementById("products");

        productsSection?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <PageTransition>
        <HeroSlider />
        <section id="products">
          {categories.map((category) => (
            <CategoryProducts key={category} category={category} />
          ))}
        </section>
    </PageTransition>
  );
}

function CategoryProducts({ category }) {
  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsByCategoryQuery(category);

  if (isLoading) {
    return <SlidProdutLoding />;
  }

  if (isError) {
    return <p style={{ paddingTop: "150px" }}>Something went wrong!</p>;
  }

  return <SlidProdut data={products} title={category.replace("-", " ")} />;
}
