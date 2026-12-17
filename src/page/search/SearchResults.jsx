import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../../components/pageTransition";
import SlidProdutLoding from "../../components/slideProduts/SlidProdutLoding";
import { SwiperSlide } from "swiper/react";
import Produt from "../../components/slideProduts/Produt";
import { categories } from "../home/Home";
function SearchResults() {
  const query = new URLSearchParams(useLocation().search).get("query");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${query}`,
        );
        const data = await response.json();
        setSearchResults(data.products || []);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchSearchResults();
    }
  }, [query]);

  const filteredProducts = searchResults.filter((product) =>
    categories.includes(product.category),
  );
  if (loading) {
    return (
      <div style={{ paddingTop: "150px" }}>
        <SlidProdutLoding />
      </div>
    );
  }
  if (filteredProducts.length === 0) {
    return (
      <div style={{ paddingTop: "150px" }} className="container">
        <p>No products found for "{query}"</p>
      </div>
    );
  }
  return (
    <PageTransition>
      <>
        <div className="slide_products FavoritesPage parnt">
          <div className="container">
            <div className="top_slide">
              <h2>Results For: {query} in {filteredProducts.length} products</h2>
            </div>
            <div className="container_produt">
              {filteredProducts?.map((product) => (
                <SwiperSlide key={product.id}>
                  <Produt product={product} />
                </SwiperSlide>
              ))}
            </div>
          </div>
        </div>
      </>
    </PageTransition>
  );
}

export default SearchResults;
