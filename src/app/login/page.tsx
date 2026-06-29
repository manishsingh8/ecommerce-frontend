"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

import { SIGNIN_MUTATION } from "@/graphql/mutations/auth";
import { loginSuccess } from "@/redux/slices/authSlice";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [signin, { loading }] = useMutation(SIGNIN_MUTATION);

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   try {
  //     const { data } = await signin({
  //       variables: {
  //         email,
  //         password,
  //       },
  //     });

  //     const result = data.signin;

  //     localStorage.setItem("token", result.token);

  //     dispatch(
  //       loginSuccess({
  //         user: result.user,
  //         token: result.token,
  //       }),
  //     );

  //     router.push("/dashboard");
  //   } catch (error: any) {
  //     alert(error.message);
  //   }
  // };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="w-[400px] p-6 border rounded-lg shadow-md"
      >
        <h1 className="text-2xl font-bold mb-5">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white p-3 rounded"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <div className="mt-4 text-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-blue-600 hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
