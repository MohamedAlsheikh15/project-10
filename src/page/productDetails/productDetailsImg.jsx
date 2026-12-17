import { useState } from "react";

function ProductDetailsImg({ product }) {
  const [loading, setLoading] = useState(true);
  const [img, setImg] = useState(null);


  return (
    <>
      <div className="imgs_item">
        <div className={loading ? "circular-loader" : "circular-loader hidden"}>
          <svg viewBox="0 0 100 100">
            <circle className="loader-track" cx="50" cy="50" r="40" />
            <circle className="loader-progress" cx="50" cy="50" r="40" />
          </svg>
        </div>

        <div className="big_img">
          <img
            src={img || product.images[0]}
            alt={product.title}
            onLoad={() => setLoading(false)}
            onError={() => {
              setLoading(false);
              <p>Error loading image</p>;
            }}
          />
        </div>
        <div className="sm_img">
          {product.images.map((image, index) => (
            <img
              className={`${image ? "" : "loader"}`}
              key={index}
              src={image}
              alt={`${product.title} ${index + 1}`}
              onClick={() => setImg(image)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default ProductDetailsImg;
