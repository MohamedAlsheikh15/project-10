
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaRegClock } from "react-icons/fa";
import PageTransition from "../../components/pageTransition";
import { blogPosts } from "./blogData";
import "./blog.css";

function BlogDetails() {
  const { id } = useParams();

  const post = blogPosts.find((item) => item.id === id);

  if (!post) {
    return (
      <div className="blog_not_found">
        <h2>Article Not Found</h2>
        <Link to="/blog">Back to Blog</Link>
      </div>
    );
  }

  return (
    <PageTransition>
      <section className="blog_details_page">
        <div className="container">

          <Link to="/blog" className="blog_back_link">
            <FaArrowLeft />
            Back to Blog
          </Link>

          <article className="blog_details">

            <div className="blog_details_header">
              <span className="blog_category">
                {post.category}
              </span>

              <h1>{post.title}</h1>

              <div className="blog_details_meta">
                <FaRegClock />
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="blog_details_image">
              <img src={post.image} alt={post.title} />
            </div>

            <p className="blog_details_intro">
              {post.description}
            </p>

            <div className="blog_article_content">
              {post.sections.map((section, index) => (
                <div key={index} className="blog_article_section">
                  <h2>{section.heading}</h2>

                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              ))}
            </div>

            <div className="blog_details_footer">
              <h3>Thank You for Reading!</h3>
              <p>
                Stay connected with Salah Store for more useful
                guides, tips, and technology insights.
              </p>

              <Link to="/blog" className="blog_back_button">
                Explore More Articles
              </Link>
            </div>

          </article>
        </div>
      </section>
    </PageTransition>
  );
}

export default BlogDetails;
