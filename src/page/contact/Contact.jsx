import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import "./Contact.css";
function Contact() {
  const contactInfo = [
    {
      title: "Email Address",
      value: "mohamedalsheikh159@gmail.com",
      description: "Send me an email anytime.",
      icon: FaEnvelope,
      link: "mailto:mohamedalsheikh159@gmail.com",
    },
    {
      title: "Phone Number",
      value: "+20 101 513 0790",
      description: "Available for calls and inquiries.",
      icon: FaPhone,
      link: "tel:+201015130790",
    },
    {
      title: "GitHub",
      value: "github.com/MohamedAlsheikh15",
      description: "Explore my projects and code.",
      icon: FaGithub,
      link: "https://github.com/MohamedAlsheikh15",
    },
    {
      title: "LinkedIn",
      value: "Mohamed Salah Al-Sheikh",
      description: "Let's connect professionally.",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/mohamedsalahalsheikh/",
    },
  ];

  return (
    <section className="contact_page">
      <div className="container">

        <div className="contact_header">
          <span className="contact_subtitle">CONTACT US</span>

          <h1>Let's Get in Touch</h1>

          <p>
            Have a question or need assistance?
            We'd love to hear from you.
            Get in touch with us through any of the
            contact channels below.
          </p>
        </div>

        <div className="contact_content">

          <div className="contact_info">
            <div className="contact_info_header">
              <h2>Contact Information</h2>

              <p>
                Feel free to reach out. We're always
                happy to connect with you.
              </p>
            </div>

            <div className="contact_cards">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.link}
                    key={index}
                    target={
                      item.title === "GitHub" ||
                      item.title === "LinkedIn"
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="contact_card"
                  >
                    <div className="contact_icon">
                      <Icon size={23} />
                    </div>

                    <div className="contact_card_text">
                      <h3>{item.title}</h3>
                      <span>{item.value}</span>
                      <p>{item.description}</p>
                    </div>

                    <FaArrowUpRightFromSquare
                      className="contact_arrow"
                      size={20}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="contact_message">
            <div className="message_icon">
              <IoChatbubbleEllipsesOutline size={35} />
            </div>

            <h2>We'd Love to Hear From You!</h2>

            <p>
              Your feedback and questions matter to us.
              Whether you're looking for more information
              about our products or need help with an order,
              we're here to make your shopping experience
              easier and better.
            </p>

            <a
              href="mailto:mohamedalsheikh159@gmail.com"
              className="contact_btn"
            >
              Send Us an Email
              <FaArrowUpRightFromSquare size={18} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
