"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { SIGNUP_MUTATION } from "@/graphql/mutations/signup"; 
import { loginSuccess } from "@/redux/slices/authSlice";
import {toast} from 'sooner';


interface SignupResponse {
  signup: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
}

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [signup, { loading }] = useMutation<SignupResponse>(SIGNUP_MUTATION);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const { data } = await signup({
      variables: {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      },
    });

    if (!data) return;

    const result = data.signup;

    localStorage.setItem("token", result.token);

    dispatch(
      loginSuccess({
        user: result.user,
        token: result.token,
      })
    );

    router.push("/login");
  } catch (error) {
    if (error instanceof Error) {
      toast.error(error.message);
    }
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="w-[400px] p-6 border rounded-lg shadow-md"
      >
        <h1 className="text-2xl font-bold mb-5">Create Account</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white p-3 rounded cursor-pointer"
        >
          {loading ? "Creating..." : "Signup"}
        </button>
      </form>
    </div>
  );
}
