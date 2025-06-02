import React from "react";
import Image from "next/image";

const CheckoutModal: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4">
          <h1 className="text-2xl font-bold">Checkout</h1>
          <button className="text-xl font-semibold">&times;</button>
        </div>

        {/* Spacer */}
        <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Card */}
          <div className="border rounded-lg p-4 space-y-4">
            <div className="w-full h-40 relative">
              <Image
                src="/your-image-path.jpg"
                alt="Course Image"
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-800">
                Sainik School 2025-26 Complete Live Foundation Batch for Class 6th
              </h2>
              <span className="text-lg font-bold text-gray-800">₹7699</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <p>Batch Valid for 6 months Till Dec 02, 2025</p>
              <button className="text-orange-600 hover:underline">Change Validity</button>
            </div>
          </div>

          {/* Right Card */}
          <div className="border rounded-lg p-4 space-y-4">
            <h2 className="text-lg font-semibold">Payment Summary</h2>
            <hr />
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span>Total Amount</span>
                <span>₹9899</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-₹2200</span>
              </div>
              <div className="flex items-center border rounded px-2 py-1 justify-between">
                <span className="text-gray-500">Have Coupon code?</span>
                <button className="text-orange-600 hover:underline text-sm">Apply</button>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-base">
                <span>Payable Amount</span>
                <span>₹7699</span>
              </div>
            </div>
          </div>
        </div>

        {/* Make Payment Button */}
        <div className="text-center mt-4">
          <button className="bg-orange-600 text-white px-6 py-2 rounded-md text-lg font-medium hover:bg-orange-700">
            MAKE PAYMENT
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;