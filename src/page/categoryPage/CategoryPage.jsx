import { useParams } from "react-router-dom";
import { categories } from "../home/Home";

import SlidProdutLoding from "../../components/slideProduts/SlidProdutLoding";

import { useGetProductsByCategoryQuery } from "../../components/store/productsApi";
import Produt from "../../components/slideProduts/Produt";
import PageTransition from "../../components/pageTransition";
import { SwiperSlide } from "swiper/react";

function CategoryPage() {
  const { category } = useParams();
  //if category in not fond return masseg
  const isValidCategory = categories.includes(category);

  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsByCategoryQuery(category, { skip: !isValidCategory });

  if (!isValidCategory) {
    return <p style={{ paddingTop: "150px" }}>Category Not Found!</p>;
  }

  if (isLoading) {
    return (
      <div style={{ paddingTop: "150px" }}>
        <SlidProdutLoding />
      </div>
    );
  }

  if (isError) {
    return <p>Error loading products!</p>;
  }

  return (
    <PageTransition>
        <div className="slide_products FavoritesPage parnt">
          <div className="container">
            <div className="top_slide">
              <h2>{category.replace("-", " ")}</h2>
              <p>{products?.length} Products</p>
            </div>
            <div className="container_produt">
              {products?.map((product) => (
                <SwiperSlide key={product.id}>
                  <Produt product={product} />
                </SwiperSlide>
              ))}
            </div>
          </div>
        </div>
    </PageTransition>
  );
}

export default CategoryPage;
