"use client";

import { useState, useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { VERIFY_OTP_MUTATION } from "@/graphql/mutations/verifyOTP";
import { loginSuccess } from "@/redux/slices/authSlice";
import { RESEND_LOGIN_OTP } from "@/graphql/mutations/resendOTP";
import {toast} from 'sooner';

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: "user" | "admin";
  addresses: Address[];
}

export interface VerifyLoginOtpResponse {
  verifyLoginOTP: {
    token: string;
    user: User;
  };
}

export interface ResendLoginOtpResponse {
  resendLoginOTP: {
    success: boolean;
    message: string;
  };
}

export default function VerifyOtpPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [resendOTP, { loading: resendLoading }] =
    useMutation<ResendLoginOtpResponse>(RESEND_LOGIN_OTP);
  const [verifyOtp, { loading }] = useMutation<VerifyLoginOtpResponse>(
    VERIFY_OTP_MUTATION
  );



 useEffect(() => {
  const storedEmail = sessionStorage.getItem("otpEmail");

  if (!storedEmail) {
    router.push("/login");
    return;
  }

  setEmail(storedEmail);

  const sentAt = sessionStorage.getItem("otpSentAt");

  if (sentAt) {
    const elapsed = Math.floor(
      (Date.now() - Number(sentAt)) / 1000
    );

    const remaining = Math.max(60 - elapsed, 0);

    setTimeLeft(remaining);
    setCanResend(remaining === 0);
  }
}, [router]);
  useEffect(() => {
  if (canResend) return;

  const interval = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(interval);
        setCanResend(true);
        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [canResend]);


  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  try {
    const { data } = await verifyOtp({
      variables: {
        email,
        otp,
      },
    });

    if (!data) return;

    const { token, user } = data.verifyLoginOTP;

    localStorage.setItem("token", token);

    dispatch(
      loginSuccess({
        user,
        token,
      })
    );

    sessionStorage.removeItem("otpEmail");
    sessionStorage.removeItem("otpSentAt");

    router.push("/dashboard");
  } catch (err: any) {
    toast.error(err.message);
  }
};
  const handleResendOTP = async () => {
  try {
    const { data } = await resendOTP({
      variables: {
        email,
      },
    });
    toast.success(data?.resendLoginOTP.message);

    sessionStorage.setItem("otpSentAt", Date.now().toString());

    setTimeLeft(60);
    setCanResend(false);
  } catch (err: any) {
    toast.error(err.message);
  }
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleVerify}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h1 className="mb-2 text-center text-3xl font-bold">Verify OTP</h1>

        <p className="mb-6 text-center text-gray-500">
          Enter the 6-digit OTP sent to
        </p>

        <p className="mb-6 text-center font-medium">{email}</p>

        <input
          type="text"
          maxLength={6}
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          className="mb-6 w-full rounded-lg border p-3 text-center text-2xl tracking-[10px] outline-none focus:border-black"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-black py-3 text-white cursor-pointer"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

       <button
        type="button"
        disabled={!canResend || resendLoading}
        onClick={handleResendOTP}
        className={`mt-4 w-full cursor-pointer ${
          canResend
            ? "text-blue-600 "
            : "cursor-not-allowed text-gray-400"
        }`}
      >
        {resendLoading
          ? "Sending..."
          : canResend
            ? "Resend OTP"
            : `Resend OTP in ${timeLeft}s`}
      </button>
      </form>
    </div>
  );
}
