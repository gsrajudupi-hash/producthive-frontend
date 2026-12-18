import { useState, useEffect ,  useRef} from "react";

import { useNavigate, useParams } from "react-router-dom";

import { ProductService } from "../service/ProductService";
import '../style/ProductForm.css';

const ProductForm = () => {
  //react hook for dynamic/Programatic navigation
  const navigate = useNavigate();

  const nameInputRef = useRef(null);

  /*The useParams hook returns an object of key/value pairs of the dynamic params 
    from the current URL that were matched by the <Route path>. Child routes inherit 
    all params from their parent routes.
    */
  const { id } = useParams(); //It fetches id from URL

  // state Management
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [madein, setMadein] = useState("");
  const [price, setPrice] = useState("");

  // componentDidUpdate usage
  useEffect(() => {

     nameInputRef.current.focus();

    if (id !== "_add") { //update operation
      ProductService.getProductById(id)
        .then((response) => {
          const product = response.data;
          setName(product.name);
          setBrand(product.brand);
          setMadein(product.madein);
          setPrice(product.price);
        })
        .catch((error) => {
          console.log("Error:" + error.message);
        });
    }
  }, [id]); // //values -id triggers re render whenever they are updated in your program,
  //you can add multiple values by separating them by commas

  const saveOrUpdateProduct = (event) => {
    event.preventDefault(); //prevents rendering of component on state change
    const product = { name, brand, madein, price }; //destructure

    if (id === "_add") {
      ProductService.createProduct(product)
        .then(() => {
          navigate("/products");
        })
        .catch((error) => {
          console.log("Error:" + error.message);
        });
    } else {
      ProductService.updateProduct(product, id)
        .then(() => {
          navigate("/products");
        })
        .catch((error) => {
          console.log("Error:" + error.message);
        });
    }
  };

  // methods to set value of state
  const changeNameHandler = (event) => {
    setName(event.target.value);
  };

  const changeBrandHandler = (event) => {
    setBrand(event.target.value);
  };

  const changeMadeinHandler = (event) => {
    setMadein(event.target.value);
  };

  const changePriceHandler = (event) => {
    setPrice(event.target.value);
  };

  const cancel = () => {
    navigate("/products");
  };

  const getTitle = () => {
    if (id === "_add") {
      return <h5 className="text-center">Add Product</h5>;
    } else {
      return <h5 className="text-center">Update Product</h5>;
    }
  };

  return (
    <div className="product-form-container">
      <div className="product-form-wrapper">
        <div className="product-form-card">
          {/* Card Header */}
          <div className="product-form-header">
            <h5>{getTitle()}</h5>
          </div>

          {/* Card Body */}
          <div className="product-form-body">
            <form>
              {/* Product Name */}
              <div className="product-form-row">
                <label>Name:</label>

                <div className="product-input-wrapper">
                  <input
                    type="text"
                    ref={nameInputRef}
                    placeholder="Enter product name"
                    name="name"
                    className="product-input"
                    value={name}
                    onChange={changeNameHandler}
                  />
                </div>
              </div>

              {/* Brand */}
              <div className="product-form-row">
                <label> Brand: </label>

                <div className="product-input-wrapper">
                  <input
                    type="text"
                    placeholder="Enter product brand"
                    name="brand"
                    className="product-input"
                    value={brand}
                    onChange={changeBrandHandler}
                  />
                </div>
              </div>

              {/* Made In */}
              <div className="product-form-row">
                <label>Made In:</label>

                <div className="product-input-wrapper">
                  <input
                    type="text"
                    placeholder="Enter country of manufacture"
                    name="madein"
                    className="product-input"
                    value={madein}
                    onChange={changeMadeinHandler}
                  />
                </div>
              </div>

              {/* Price */}
              <div className="product-form-row">
                <label> Price:</label>

                <div className="product-input-wrapper">
                  <input
                    type="number"
                    placeholder="Enter product price"
                    name="price"
                    className="product-input"
                    value={price}
                    onChange={changePriceHandler}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="product-form-buttons">
                <button
                  type="button"
                  className="save-product-btn"
                  onClick={saveOrUpdateProduct}
                >
                  {id === "_add" ? "Save Product" : "Update Product"}
                </button>

                <button
                  type="button"
                  className="cancel-product-btn"
                  onClick={cancel}
                >
                  Cancel{" "}
                </button>
              </div>
            </form>
          </div>

          {/* Card Footer */}
          <div className="product-form-footer">
            <small>Product Hive · Product Management</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
