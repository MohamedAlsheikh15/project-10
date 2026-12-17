import { tr } from "framer-motion/client";
import { useState } from "react";

function ImgProdut({ src, alt }) {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <div className={loading ? "circular-loader" : "circular-loader hidden"}>
        <svg viewBox="0 0 100 100">
          <circle className="loader-track" cx="50" cy="50" r="40" />
          <circle className="loader-progress" cx="50" cy="50" r="40" />
        </svg>
      </div>

      <img
        src={src}
        alt={alt}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          <p>Error loading image</p>;
        }}
      />
    </>
  );
}

export default ImgProdut;
