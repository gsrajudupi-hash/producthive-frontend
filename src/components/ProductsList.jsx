import { useState, useEffect, useRef } from "react";

import { ProductService } from "../service/ProductService";
import "../style/ProductList.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useNavigate } from "react-router-dom";

const ProductsList = () => {
  //The useNavigate hook lets you navigate programmatically within your React code.
  const history = useNavigate();

  const messageRef = useRef(null);

  //state mamanagement using useState() react Hook
  //define array to store product objects
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  //ueh
  useEffect(() => {
    if (message) {
      messageRef.current?.focus();
    }
    fetchProducts();
  }, [message]);

  //user defined function
  const fetchProducts = () => {
    ProductService.getProducts()
      .then((response) => {
        // Invoke Service method
        setProducts(response.data); // setting response to state
      })
      .catch((error) => {
        console.log("Error:" + error.message);
      });
  };

  const addProduct = () => {
    history("/new/_add"); // Loads Component ProductForm and pass '_add' as parameter
  };

  const editProduct = (id) => {
    history(`/new/${id}`); // use back Quote operator
  };

  const deleteProduct = (id) => {
    ProductService.deleteProduct(id)
      .then(() => {
        // setProducts(products.filter(product => product.id !== id));
        fetchProducts(); // Refresh products list
        setMessage("Product deleted successfully.");

        // Clear the message after 2 seconds
        setTimeout(() => {
          setMessage(""); //clear message after 2 secs
        }, 2000);
      })
      .catch((error) => {
        console.log("Error:" + error.message);
      });
  };

  const viewProduct = (id) => {
    history(`/view/${id}`); // use back Quote operator
  };

  return (
    <div className="product-container">
      {/* Page Header */}
      <div className="product-header">
        <div className="product-heading">
          <h2>
            <FontAwesomeIcon icon="list" /> Products List
          </h2>

          <p>Manage, view, update and delete your products.</p>
        </div>

        <button className="add-product-btn" onClick={addProduct}>
          <FontAwesomeIcon icon="plus" /> Add Product
        </button>
      </div>

      {/* Products Table Card */}
      <div className="product-card">
        <div className="product-card-header">
          <h5>Product Inventory</h5>
          <span className="product-count">{products.length} Products</span>
        </div>

        <div className="product-card-body">
          <div className="product-table-responsive">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Product ID</th>
                  <th>Product Name</th>
                  <th>Brand</th>
                  <th>Made In</th>
                  <th className="price-heading">Price</th>
                  <th className="actions-heading">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.length > 0 ? (
                  products.map((prod) => (
                    <tr key={prod.id}>
                      <td>
                        <span className="product-id">{prod.pid}</span>
                      </td>

                      <td className="product-name">{prod.name}</td>

                      <td className="product-brand">{prod.brand}</td>

                      <td>{prod.madein}</td>

                      <td className="product-price">
                        {Number(prod.price).toLocaleString("en-IN", {
                          style: "currency",
                          currency: "INR",
                        })}
                      </td>

                      <td>
                        <div className="product-actions">
                          {/* Edit Product */}
                          <button
                            type="button"
                            className="action-btn edit-btn"
                            title="Edit Product"
                            aria-label={`Edit ${prod.name}`}
                            onClick={() => editProduct(prod.pid)}
                          >
                            <FontAwesomeIcon icon="edit" />
                          </button>

                          {/* Delete Product */}
                          <button
                            type="button"
                            className="action-btn delete-btn"
                            title="Delete Product"
                            aria-label={`Delete ${prod.name}`}
                            onClick={() => deleteProduct(prod.pid)}
                          >
                            <FontAwesomeIcon icon="trash" />
                          </button>

                          {/* View Product */}
                          <button
                            type="button"
                            className="action-btn view-btn"
                            title="View Product"
                            aria-label={`View ${prod.name}`}
                            onClick={() => viewProduct(prod.pid)}
                          >
                            <FontAwesomeIcon icon="list" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">
                      <div className="empty-state">
                        <FontAwesomeIcon icon="list" className="empty-icon" />

                        <h6>No Products Found</h6>
                        <p>Add a product to get started.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Card Footer */}
        <div className="product-card-footer">
          Product Hive · Product Management
        </div>
      </div>

      {/* Success Message */}
      {message && (
        <div
          className="product-success-message"
          ref={messageRef}
          tabIndex="-1"
          role="status"
          aria-live="polite"
        >
          <FontAwesomeIcon icon="check-circle" />
          {message}
        </div>
      )}
    </div>
  );
};

export default ProductsList;
