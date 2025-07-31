
"use client";
import { XCircle } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";



export default function PaymentFailed() {

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-712270860/XsPOCMmuvvwaEIzI0dMC',
        value: 1.0,
        currency: 'INR',
        transaction_id: '', // Optional: pass your order ID here
      });
    }
  }, []);
  
  const router = useRouter();
    useEffect(() => {
      const timer = setTimeout(() => {
        router.push("/learning/home");
      }, 5000);
      return () => clearTimeout(timer);
    }, [router]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <XCircle className="w-16 h-16 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Failed</h2>
        <p className="text-gray-600 mb-6">
          Unfortunately, your transaction could not be completed. Please try again or contact support.
        </p>

        <Link href="/">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-all">
            Try Again
          </button>
        </Link>
      </div>
    </div>
  );
}
