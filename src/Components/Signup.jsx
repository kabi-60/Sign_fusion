  import React, { useState } from "react";
  import { useNavigate } from "react-router-dom";
  import test from "../assets/test.png";
  import { createUser, setSessionUser } from "../util/userData";

  const Signup = () => {
    const navigate = useNavigate();

    const [formValues, setFormValues] = useState({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      remember: false,
    });

    const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormValues((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      // Basic validation
      if (!formValues.username || !formValues.email || !formValues.password) {
        alert("Please fill all required fields.");
        return;
      }

      if (formValues.password !== formValues.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const ok = createUser({
        username: formValues.username,
        email: formValues.email,
        password: formValues.password, // Never store plain passwords in production
      });

      if (!ok) {
        alert("Username already taken!");
        return;
      }

      setSessionUser(formValues.username);
      alert("Signup successful!");
      navigate("/statistics"); // redirect user to Statistics page
    };

    return (
      <div className="min-h-screen mt-10 flex items-center justify-center">
        {/* Container */}
        <div className="max-w-6xl container mx-auto border rounded-4xl">
          <div className="flex justify-center px-6 my-12">
            {/* Row */}
            <div className="w-full xl:w-3/4 lg:w-11/12 flex">
              {/* Left side - Background image */}
              <div className="w-full h-auto border-r-2 bg-gray-400 hidden lg:block lg:w-1/2 bg-cover rounded-l-lg">
                <img
                  src={test}
                  alt="signup illustration"
                  className="text-center object-cover h-full"
                />
              </div>

              {/* Right side - Signup Form */}
              <div className="w-full lg:w-1/2 bg-white p-5 rounded-lg lg:rounded-l-none">
                <h3 className="pt-4 text-4xl font-bold text-center">
                  Create an Account!
                </h3>

                <form
                  className="px-8 pt-6 pb-8 mb-4 bg-white rounded"
                  onSubmit={handleSubmit}
                >
                  {/* Username */}
                  <div className="mb-4">
                    <label
                      className="block mb-2 text-sm font-bold text-gray-700"
                      htmlFor="username"
                    >
                      Username
                    </label>
                    <input
                      className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
                      id="username"
                      name="username"
                      type="text"
                      placeholder="Username"
                      value={formValues.username}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label
                      className="block mb-2 text-sm font-bold text-gray-700"
                      htmlFor="email"
                    >
                      Email
                    </label>
                    <input
                      className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={formValues.email}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label
                      className="block mb-2 text-sm font-bold text-gray-700"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <input
                      className="w-full px-3 py-2 mb-3 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Enter password"
                      value={formValues.password}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Confirm Password */}
                  <div className="mb-4">
                    <label
                      className="block mb-2 text-sm font-bold text-gray-700"
                      htmlFor="confirmPassword"
                    >
                      Confirm Password
                    </label>
                    <input
                      className="w-full px-3 py-2 mb-3 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm password"
                      value={formValues.confirmPassword}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Remember Me */}
                  <div className="mb-4">
                    <input
                      className="mr-2 leading-tight"
                      type="checkbox"
                      id="remember"
                      name="remember"
                      checked={formValues.remember}
                      onChange={handleChange}
                    />
                    <label className="text-sm" htmlFor="remember">
                      Remember Me
                    </label>
                  </div>

                  {/* Signup button */}
                  <div className="mb-6 text-center">
                    <button
                      className="w-full px-4 py-2 font-bold text-white bg-[#2B788B] rounded-full hover:bg-blue-700 focus:outline-none focus:shadow-outline"
                      type="submit"
                    >
                      Sign Up
                    </button>
                  </div>

                  <hr className="mb-6 border-t" />

                  {/* Links */}
                  <div className="text-center">
                    <a
                      className="inline-block text-sm text-[#2B788B] align-baseline hover:text-blue-800"
                      href="/login"
                    >
                      Already have an account? Login!
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default Signup;
