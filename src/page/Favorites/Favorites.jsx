import "./favorites.css";
import Produt from "../../components/slideProduts/Produt";
import { SwiperSlide } from "swiper/react";
import { useSelector } from "react-redux";
import PageTransition from "../../components/pageTransition";

function Favorites() {
  const items = useSelector((state) => state.Favorites.items);

  return (
    <PageTransition>
      <>
        <div className="slide_products FavoritesPage parnt">
          <div className="container">
            <div className="top_slide">
              <h2>Your Favorites</h2>
              <p>{items?.length} Products</p>
            </div>
            <div className="container_produt">
              {items?.map((product) => (
                <SwiperSlide key={product.id}>
                  <Produt product={product} />
                </SwiperSlide>
              ))}
            </div>
          </div>
        </div>
      </>
    </PageTransition>
  );
}

export default Favorites;
