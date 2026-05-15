import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { postData } from "../utils/fetchApi";

import { AuthContext } from "../context/AuthContext";

export default function SignUp() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSignUp = async (data) => {
    try {
      const checkUser = await axios.get(
        `http://localhost:3000/users?email=${data.email}`,
      );

      if (checkUser.data.length > 0) {
        alert("Email already exists");

        return;
      }

      const res = await postData("users", {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      login(res.data);

      navigate("/");
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="h-[80vh] flex items-center justify-center">
      <form
        onSubmit={handleSubmit(handleSignUp)}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-5"
      >
        <legend className="fieldset-legend text-2xl font-bold">Sign Up</legend>

        {/* NAME */}
        <label className="label">Name</label>

        <input
          type="text"
          className="input"
          placeholder="Your Name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters",
            },
          })}
        />

        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}

        <label className="label mt-2">Email</label>

        <input
          type="email"
          className="input"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
          })}
        />

        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}

        <label className="label mt-2">Password</label>

        <input
          type="password"
          className="input"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}

        <button type="submit" className="btn btn-neutral mt-4">
          Sign Up
        </button>

        <Link className="m-auto mt-2 text-sm hover:underline" to="/login">
          Already have an account? Login
        </Link>
      </form>
    </div>
  );
}
