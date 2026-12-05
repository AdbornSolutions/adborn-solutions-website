import BlogHero from "../components/blog/BlogHero";
import BlogArticles from "../components/blog/BlogArticles";
// Layout Component
import Footer from "../components/layout/Footer";

function Blog() {
  return (
    <>
      <BlogHero />
      <BlogArticles />
      <Footer/>

    </>
  );
}

export default Blog;