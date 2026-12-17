
import { Link } from "react-router-dom";
import "./Accessories.css";

function Accessories() {
  return (
    <section className="accessories_page">
      <div className="container">
        <div className="accessories_content">

          <h1>Discover the Latest Accessories</h1>

          <p>
            Complete your style and make your everyday experience
            better with our diverse collection of unique accessories.
          </p>

          <p>
            Discover products that combine modern design, quality,
            and practicality, and choose what suits your style and
            needs from phone accessories, watches, tech products,
            and more.
          </p>

          <h2>
            Everything You Need, in the Little Details That Make a Big Difference.
          </h2>

          <Link to="/#products" className="shop_link">
            Shop Now and Explore Our Collection!
          </Link>

        </div>
      </div>
    </section>
  );
}

export default Accessories;
