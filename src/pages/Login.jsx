import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";

import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/users?email=${data.email}`,
      );

      const user = res.data[0];

      if (!user) {
        alert("User not found");
        return;
      }

      if (user.password !== data.password.trim()) {
        alert("Wrong password");
        return;
      }

      login(user);

      navigate("/");
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="m-auto h-[80vh] flex items-center justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-6"
      >
        <legend className="fieldset-legend text-2xl font-bold">Login</legend>

        <label className="label">Email</label>

        <input
          type="email"
          className="input w-full"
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
          className="input w-full"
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
          Login
        </button>

        <Link className="m-auto mt-2 text-sm hover:underline" to="/signUp">
          Don't have an account? Sign Up
        </Link>
      </form>
    </div>
  );
}
