import { Link } from "react-router-dom";
import { FaGithub, FaLink, FaLinkedinIn } from "react-icons/fa";
import "./footer.css";

const FooterLinks = [
  { title: "Home", link: "/" },
  { title: "About Us", link: "/about" },
  { title: "Accessories", link: "/accessories" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer_content">
          {/* Personal Information */}
          <div className="footer_about">
            <h2>Mohamed Salah</h2>

            <p>
              computer since & Computing Graduate
              <br />
              Full Stack Developer
            </p>

            <p className="footer_description">
              Passionate about building modern, responsive, and user-friendly
              web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer_links">
            <h3>Quick Links</h3>

            <ul>
              {FooterLinks.map((item) => (
                <li key={item.link}>
                  <Link to={item.link}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div className="footer_social">
            <h3>Connect With Me</h3>

            <p>Let's connect and build something great.</p>

            <div className="social_icons">
              <a
                href="https://github.com/MohamedAlsheikh15"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/mohamedsalahalsheikh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://linktr.ee/mohamedalsheikh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="linktr"
                title="linktr"
              >
                <FaLink />
              </a>
            </div>
          </div>
        </div>

        <div className="footer_bottom">
          <p>
            © {new Date().getFullYear()} Mohamed Salah. All Rights Reserved.
          </p>

          <p>Designed & Developed with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
