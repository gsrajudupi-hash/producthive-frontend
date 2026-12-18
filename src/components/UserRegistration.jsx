import {useState} from 'react';
import { Link,useNavigate } from 'react-router-dom';

import { Dealer } from '../model/Dealer';
import {useAuth} from '../context/AuthContext';
import '../style/UserRegistration.css';

function UserRegistration() {

    const { register } = useAuth(); //Hook to access global state
    const navigate = useNavigate();

    // Initialize state using Dealer model class
    const [form, setForm] = useState(new Dealer());

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

     // Handle input changes
    const handleChange = (event) => {

        const { name, value } = event.target;

        // Handle nested Address properties
        if (["street", "city", "pincode"].includes(name)) {

            setForm((previous) => ({
                ...previous,
                address: {
                    ...previous.address,
                    [name]: value
                }
            }));

        } else {

            setForm((previous) => ({
                ...previous,
                [name]: value
            }));
        }
    };

    // Handle form submission
    const handleSubmit = async (event) => {

        event.preventDefault();

        setMessage("");
        setError("");

        try {

            const response = await register({...form,
                address: {
                    ...form.address,
                    pincode: Number(form.address.pincode)
                }

            });

            setMessage(
                response.message || "Registration successful"
            );

            setTimeout(() => navigate("/login"), 3000);

        } catch (err) {

            console.log(err.message);

            setError(
                err.response?.data?.detail ||
                err.response?.data?.message ||
                "Registration failed."
            );
        }
    };


  return (
   <div className="auth-container">

            <form className="auth-card" onSubmit={handleSubmit}>

                <h2>Dealer Registration</h2>

                {/* Success Message */}
                {message && (
                    <p className="success">{message}</p>
                )}

                {/* Error Message */}
                {error && (
                    <p className="error">{error}</p>
                )}

                {/* First Name */}
                <input
                    name="fname"
                    placeholder="First Name"
                    value={form.fname}
                    onChange={handleChange}
                    required
                />

                {/* Last Name */}
                <input
                    name="lname"
                    placeholder="Last Name"
                    value={form.lname}
                    onChange={handleChange}
                    required
                />

                {/* Email */}
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                {/* Password */}
                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    minLength={8}
                    maxLength={72}
                    required
                />

                {/* Phone Number */}
                <input
                    name="phoneNo"
                    placeholder="Phone Number"
                    value={form.phoneNo}
                    onChange={handleChange}
                    required
                />

                {/* Date of Birth */}
                <input
                    id="dob"
                    name="dob"
                    type="date"
                    placeholder="Date of Birth"
                    value={form.dob}
                    onChange={handleChange}
                    required
                />

                {/* Address - Street */}
                <input
                    name="street"
                    placeholder="Street"
                    value={form.address.street}
                    onChange={handleChange}
                    required
                />

                {/* Address - City */}
                <input
                    name="city"
                    placeholder="City"
                    value={form.address.city}
                    onChange={handleChange}
                    required
                />

                {/* Address - Pincode */}
                <input
                    name="pincode"
                    type="number"
                    placeholder="Pincode"
                    value={form.address.pincode}
                    onChange={handleChange}
                    required
                />

                {/* Submit Button */}
                <button type="submit">
                    Register
                </button>

                <p>
                    Already registered? <Link to="/login">Login</Link>
                </p>

            </form>

        </div>

  )
}

export default UserRegistration
