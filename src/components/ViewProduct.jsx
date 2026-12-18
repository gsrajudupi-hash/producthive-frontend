import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { ProductService } from "../service/ProductService";
import "../style/ViewProduct.css";

const ViewProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const headInputRef = useRef(null);

  const [product, setProduct] = useState({});

  // componentDidUpdate usage
  useEffect(() => {
    headInputRef.current.focus();

    ProductService.getProductById(id)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((error) => {
        console.log("Error:" + error.message);
      });
  }, [id]);

  const backProduct = () => {
    navigate("/products");
  };

  return (
    <div className="view-product-container">
      <div className="view-product-wrapper">
        <div className="view-product-card">
          {/* Card Header */}
          <div className="view-product-header">
            {/*   <div className="view-product-header-icon">
               <i className="fas fa-box-open"></i> 
            </div> */}

            <h4 ref={headInputRef} tabIndex="-1">
              View Product Details
            </h4>
            <p>Product information and specifications</p>
          </div>

          {/* Product Details */}
          <div className="view-product-body">
            {/* Product ID */}
            <div className="product-detail-row">
              <label>Product ID</label>
              <div className="product-detail-value product-id-value">
                {product.pid}
              </div>
            </div>

            {/* Product Name */}
            <div className="product-detail-row">
              <label>Product Name</label>
              <div className="product-detail-value">{product.name}</div>
            </div>

            {/* Product Brand */}
            <div className="product-detail-row">
              <label>Product Brand</label>
              <div className="product-detail-value">{product.brand}</div>
            </div>

            {/* Made In */}
            <div className="product-detail-row">
              <label>Made In</label>
              <div className="product-detail-value">{product.madein}</div>
            </div>

            {/* Product Price */}
            <div className="product-detail-row price-detail-row">
              <label>Product Price</label>
              <div className="product-detail-value product-price-value">
                ₹{product.price}
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="view-product-footer">
            <button
              type="button"
              className="back-products-btn"
              onClick={backProduct}
            >
              <i className="fas fa-arrow-left"></i>
              Back To Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProduct;
