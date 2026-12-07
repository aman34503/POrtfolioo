import React, { useState, useEffect } from "react";
import { fetchHashnodePosts } from "../../utils/blogApi";
import blogLinksFallback from "../../pages/Blog/blogLinks.json";
import { Link } from "react-router-dom";
import "./WritingSection.css";

const WritingSection = () => {
  const [posts, setPosts] = useState(blogLinksFallback);

  useEffect(() => {
    let cancelled = false;
    fetchHashnodePosts()
      .then((data) => !cancelled && data?.length > 0 && setPosts(data))
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  /* Show top 4 on the homepage for a minimal rhythm */
  const visiblePosts = posts.slice(0, 4);

  return (
    <section className="section writing" id="writing" aria-labelledby="writing-heading">
      <div className="page-inner">
        <span className="section-number">05</span>
        <div className="writing-header-row">
          <h2 className="section-heading" id="writing-heading">writing</h2>

          <div className="writing-header-links">
            <Link to="/blog" className="writing-all-link">
              all posts →
            </Link>
            <span className="writing-link-sep" aria-hidden="true">·</span>
            <a
              href="https://aman004.hashnode.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="writing-all-link"
            >
              hashnode ↗
            </a>
          </div>
        </div>

        <ul className="writing-list">
          {visiblePosts.map((post, i) => (
            <li key={post.id || i} className="writing-item">
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="writing-link"
              >
                <span className="writing-title">{post.title.toLowerCase()}</span>
                <span className="writing-meta">
                  {(post.time || "").toLowerCase()}
                  {post.brief && (
                    <span className="writing-read-time">
                      {" "}· {Math.max(1, Math.ceil((post.brief?.length || 0) / 200))} min
                    </span>
                  )}
                  <span className="writing-ext-arrow" aria-hidden="true"> ↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WritingSection;
