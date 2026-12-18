import { useState } from "react";

import { ProductService } from "../service/ProductService";
import "../style/ProductSearch.css";

const ProductSearch = () => {

  // state mgmt
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState();

  const handleSearch = async () => {
    try {
      const data = await ProductService.searchProductByName(searchTerm);
      if (data.length === 0) {
        setMessage("No Products Found");
        setProducts([]);
      } else if (data.status === 404) {
        setMessage("No Products Found");
      } else {
        setMessage("");
        setProducts(data);
      }
    } catch (error) {
      console.error("Error Searching for Prodcuts :", error);
      setMessage("No Products Found");
      setProducts([]);
    }
  };
  return (
    <div>
      <br />
      <div className="product-search-container">
        <h2 style={{ color: "green" }}>Product Search</h2>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Enter product name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
        {message && <p className="message">{message}</p>}
        {products.length > 0 && (
          <table className="product-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Brand</th>
                <th>Made In</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.pid}</td>
                  <td>{product.name}</td>
                  <td>{product.brand}</td>
                  <td>{product.madein}</td>
                  <td>{product.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProductSearch;
