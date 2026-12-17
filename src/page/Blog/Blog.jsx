
import { Link } from "react-router-dom";
import { FaArrowRight, FaRegClock } from "react-icons/fa";
import PageTransition from "../../components/pageTransition";
import { blogPosts } from "./blogData";
import "./blog.css";

function Blog() {
  return (
    <PageTransition>
      <section className="blog_page">
        <div className="container">

          <div className="blog_header">
            <span className="blog_subtitle">OUR BLOG</span>

            <h1>Explore Our Latest Articles</h1>

            <p>
              Discover useful tips, technology guides, and expert
              insights to help you make smarter shopping decisions.
            </p>
          </div>

          <div className="blog_grid">
            {blogPosts.map((post) => (
              <article className="blog_card" key={post.id}>

                <Link
                  to={`/blog/${post.id}`}
                  className="blog_image"
                >
                  <img src={post.image} alt={post.title} />
                </Link>

                <div className="blog_card_content">

                  <span className="blog_category">
                    {post.category}
                  </span>

                  <h2>
                    <Link to={`/blog/${post.id}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p>{post.description}</p>

                  <div className="blog_card_footer">

                    <span className="blog_read_time">
                      <FaRegClock />
                      {post.readTime}
                    </span>

                    <Link
                      to={`/blog/${post.id}`}
                      className="blog_read_more"
                    >
                      Read More
                      <FaArrowRight />
                    </Link>

                  </div>

                </div>
              </article>
            ))}
          </div>

        </div>
      </section>
    </PageTransition>
  );
}

export default Blog;
