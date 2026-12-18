import { useState, useEffect } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { DealerService } from "../service/DealerService";
import '../style/DealerList.css'


const DealerList = () => {

    // state mgmt
    const [dealerInfo, setDealerInfo] = useState([]);

    //componentDidMount
    // run each time once , when component is rendered
    useEffect(() => {
      
        fetchDealerInfo();
        
      }, []);
  
      const fetchDealerInfo = async () => {
          try {
            const data = await DealerService.getDealerInfo();
            setDealerInfo(data);
          } catch (error) {
            console.error("Error fetching dealer info:", error);
          }
        };

  return (
    <div className="dealer-page-container">

      {/* Page Header */}
      <div className="dealer-page-header">
        <h2>
          <FontAwesomeIcon icon="people-group" />
          Dealer Information
        </h2>

        <p>
          View and manage registered dealer information.
        </p>
      </div>

      {/* Dealer Information Card */}
      <div className="dealer-card">

        {/* Card Header */}
        <div className="dealer-card-header">

          <h5>Registered Dealers</h5>

          <span className="dealer-count-badge">
            {dealerInfo.length} Dealers
          </span>

        </div>

        {/* Dealer Table */}
        <div className="dealer-card-body">

          <div className="dealer-table-wrapper">

            <table className="dealer-table">

              <thead>
                <tr>
                  <th>Dealer ID</th>
                  <th>Full Name</th>
                  <th>Telephone</th>
                  <th>Email</th>
                  <th>Street</th>
                  <th>City</th>
                  <th>Pincode</th>
                </tr>
              </thead>

              <tbody>
                {dealerInfo.length > 0 ? (
                  dealerInfo.map((dealer) => (
                    <tr key={dealer.id}>

                      {/* Dealer ID */}
                      <td>
                        <span className="dealer-id-badge">
                          #{dealer.id}
                        </span>
                      </td>

                      {/* Full Name */}
                      <td className="dealer-name">
                        {dealer.fname} {dealer.lname}
                      </td>

                      {/* Telephone */}
                      <td className="dealer-phone">
                        <FontAwesomeIcon
                          icon="phone"
                          className="phone-icon"
                        />
                        {dealer.phoneNo}
                      </td>

                      {/* Email */}
                      <td className="dealer-email">
                        <a href={`mailto:${dealer.email}`}>
                          {dealer.email}
                        </a>
                      </td>

                      {/* Street */}
                      <td className="dealer-street">
                        {dealer.street}
                      </td>

                      {/* City */}
                      <td>
                        <span className="dealer-city-badge">
                          {dealer.city}
                        </span>
                      </td>

                      {/* Pincode */}
                      <td className="dealer-pincode">
                        {dealer.pincode}
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">

                      {/* Empty State */}
                      <div className="dealer-empty-state">

                        <div className="dealer-empty-icon">
                          <FontAwesomeIcon icon="people-group" />
                        </div>

                        <h6>No Dealers Found</h6>

                        <p>
                          No dealer information is currently available.
                        </p>

                      </div>

                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>

        </div>

        {/* Card Footer */}
        <div className="dealer-card-footer">
          Product Hive · Dealer Management
        </div>

      </div>

    </div>

  )
}

export default DealerList
