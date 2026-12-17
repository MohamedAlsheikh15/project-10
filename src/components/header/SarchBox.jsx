import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { categories } from "../../page/home/Home";

function SarchBox() {
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");

  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    setSuggestions([]);
  }, [location]);


  const handilSubmint = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
    }
    setSuggestions([]);
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      setSuggestions([]);
      return;
    }
    const fetchSuggestions = async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm}`,
        );
        
        const data = await response.json();
        setSuggestions(data.products || []);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      }
    };

    const debounceTimeout = setTimeout(() => {
      fetchSuggestions();
    }, 300);

    return () => clearTimeout(debounceTimeout);
  }, [searchTerm]);
  const filteredProducts = suggestions.filter((product) =>
    categories.includes(product.category)
  ).slice(0, 5); // Limit to 5 suggestions

  return (
    <div className="serachBox_Contaienr">
      <form onSubmit={handilSubmint} className="search_box">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="search for prodacts"
          onChange={(e) => setSearchTerm(e.target.value)}
          autocomplete="off"
        />
        <button type="submit">
          <FaSearch />
        </button>
      </form>
      {filteredProducts.length > 0 && (
        <ul className="suggestions">
          {filteredProducts.map((suggestion) => (
            <Link to={`/product/${suggestion.id}`}>
              <li key={suggestion.id} className="suggestion_item">
                <img src={suggestion.thumbnail} alt={suggestion.title} />
                <span>{suggestion.title}</span>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SarchBox;
