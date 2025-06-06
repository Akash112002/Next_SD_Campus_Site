"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import EnterOTPImg from "@/assets/login-img/Enter-OTP-Img.png";
import OTP2 from "@/assets/login-img/otp-2.png";
import {verifyOtp} from "@/actions/home";

export default function OTP() {
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!otp) {
            setError("Otp is required.");
            return;
        }

        setError("");
        const data = {
            otp
          };
        const verifyOtpRes = await verifyOtp(data);
        console.log(verifyOtpRes);
        console.log("verifying OTP to:", otp);
        if (verifyOtpRes?.status) {
            console.log("before",localStorage.getItem("authToken"))
            localStorage.setItem("authToken", verifyOtpRes?.data?.token);
            console.log("after",localStorage.getItem("authToken"))
            router.push("/learning/home");
        }else{
            router.push("/")
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="w-full max-w-6xl bg-white rounded-[20px] shadow-md flex flex-col md:flex-row items-center p-8 gap-8">
                <div className="hidden md:block w-1/2">
                    <Image
                        src={EnterOTPImg}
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
                    <div className="flex justify-center py-1">
                        <Image
                            src={OTP2}
                            width={150}
                            height={150}
                            alt="Login"
                            className="object-contain"
                        />

                    </div>
                    <h2 className="text-2xl text-black mb-6 text-center">
                        Enter OTP
                    </h2>
                    <h6 className="text-center">
                        OTP sent to +91 94xxxxxxxxx
                        <span className="text-primary">
                            Change
                        </span>
                    </h6>

                    {error && (
                        <p className="text-red-500 text-sm text-center mb-4">{error}</p>
                    )}

                    <div className="mb-4 py-4">
                        <input
                            type="tel"
                            pattern="[0-9]{6}"
                            maxLength={10}
                            className="w-full px-4 py-2 border rounded-md  border-orange-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={otp}
                            placeholder="Enter Otp No"
                            onChange={(e) => setOtp(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <button
                            type="submit"
                            className="w-full bg-button py-3 hover:shadow-xl shadow text-lg rounded-lg"
                        >
                            Proceed
                        </button>
                    </div>

                    <div>
                    <p className="text-l py-2 text-center">
                        By continuing, you agree to our {" "}
                        <a href="https://www.sdcampus.com/privacy-policy">
                            <span className="text-primary">Privacy Policy</span>
                        </a> {" "}
                        and {" "}
                        <a href="https://www.sdcampus.com/terms-and-conditions">
                            <span className="text-primary">Terms & Conditions</span>
                        </a>
                    </p>
                    </div>
                    {/* <Link a href=""> </Link> */}
                </form>
            </div>
        </div>
    );
}
