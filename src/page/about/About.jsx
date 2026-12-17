import { Link } from "react-router-dom";
import "./about.css";
function AboutUs() {
  return (
    <section className="about-us">
      <div className="container">
        <h1>About Salah Store</h1>

        <p>
          Welcome to Salah Store! We believe that shopping should be simple,
          convenient, and enjoyable. Our goal is to provide a modern online
          shopping experience where you can easily explore products and find
          everything you need.
        </p>

        <div className="about-content">
          <div>
            <h2>Our Mission</h2>
            <p>
              Our mission is to make online shopping easier and more accessible
              through a user-friendly platform, modern design, and seamless
              navigation.
            </p>
          </div>

          <div>
            <h2>Why Choose Salah Store?</h2>
            <p>
              We focus on providing a smooth shopping experience, easy
              navigation, a responsive design, and a variety of products to
              explore.
            </p>
          </div>

          <div>
            <h2>Our Vision</h2>
            <p>
              We aim to create a shopping platform that combines simplicity,
              convenience, and a modern digital experience while continuously
              improving to meet our customers' expectations.
            </p>
          </div>
        </div>

        <div className="about-footer">
          <h2>Built with Passion</h2>
          <p>
            Salah Store is a project driven by passion for technology,
            creativity, and web development. Every detail is designed with care
            to deliver a better online shopping experience.
          </p>

          <h3>Thank you for choosing Salah Store!</h3>

          <Link to="/#products">Happy Shopping!</Link>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
