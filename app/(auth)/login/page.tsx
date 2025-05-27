"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import login from "@/app/login-img/login.png";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!mobile) {
      setError("Mobile number is required.");
      return;
    }

    setError("");
    console.log("Sending OTP to:", mobile);
    router.push("/dashboard");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-6xl bg-white rounded-[20px] shadow-md flex flex-col md:flex-row items-center p-8 gap-8">
        <div className="hidden md:block w-1/2">
          <Image
            src={login}
            width={500}
            height={500}
            alt="Login"
            className="object-contain"
          />
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded shadow-md w-full md:w-1/2 max-w-sm"
        >
          <h2 className="text-2xl text-gray-300 mb-6 text-center">
            Welcome To <br />
            <span className="text-2xl font-bold text-black">Sd Campus</span>
          </h2>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          <div className="mb-4">
            <input
              type="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={mobile}
              placeholder="Enter Mobile No"
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="submit"
              className="w-full bg-button py-3 hover:shadow-xl shadow text-lg"
            >
              SEND OTP
            </button>
          </div>

          <div>
            <p className="text-l py-2 text-center">
              By continuing you agree to our{" "}
              <span className="text-primary">Terms & Conditions</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
