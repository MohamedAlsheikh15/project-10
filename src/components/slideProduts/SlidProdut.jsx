import Produt from "./Produt";
import "./slideProdut.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
export default function SlidProdut({ data, title }) {
  return (

      <div className="slide_products slide">
        <div className="container">
          <div className="top_slide">
            <h2>{title}</h2>
            <p>{data?.length} Products</p>
          </div>

          <Swiper
            loop={true}
            autoplay={{ delay: 250000, disableOnInteraction: false }}
            slidesPerView="auto"
            spaceBetween={1}
            navigation={true}
            modules={[Navigation, Autoplay]}
            className="mySwiper"
          >
            {data?.map((product) => (
              <SwiperSlide key={product.id}>
                <Produt product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

  );
}
