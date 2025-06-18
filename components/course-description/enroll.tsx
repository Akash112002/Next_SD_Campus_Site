import React, {useState} from "react";
import Image from "next/image";
import { initiateCoursePayment } from "@/actions/home";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  batchDetails?: any;
  selectedValidity?: any;
  setSelectedValidity?: (validity: any) => void;
  selectedTab?: number | null;
};
const Enroll: React.FC<Props> = ({ isOpen, onClose, children, batchDetails, selectedValidity }) => {
  if (!isOpen) {
    return <></>;
  }

  const makePayment = async () => {
      let amount;
          
      if (selectedValidity?.salePrice) {
        amount = selectedValidity?.salePrice;
      } else {
        amount = selectedValidity?.regularPrice;
      }
      const course = batchDetails;
      const from = localStorage.getItem("from");
      const selectedPlan = localStorage.getItem("selectedPlan");
      const emiInstallment = localStorage.getItem("emiInstallment");
      const totalAmountOfInstallment = localStorage.getItem("totalAmountOfInstallment");
      const CouponId = localStorage.getItem("CouponId");
        let dataForGenerate = {
          batchId: course?.id,
          amount: amount.toFixed(2),
          coins: 0,
          isEmi: from !== "emi" ? false : true,
          noOfInstallments: from !== "emi" ? "" : selectedPlan,
          eachInstallmentAmount: from !== "emi" ? "" : emiInstallment,
          fullAmount: from !== "emi" ? "" : totalAmountOfInstallment,
          utm_campaign: "",
          utm_medium: "",
          utm_source: "",
          platform: "website",
          couponId: CouponId,
          validityId: "", // Added validityId to the object
        };
        if (selectedValidity?.id !== "" || selectedValidity?.validityId !== "") {
          dataForGenerate.validityId = selectedValidity?.id
            ? selectedValidity?.id
            : selectedValidity?.validityId;
        }
  
      
        console.log("dataForGenerate", dataForGenerate);
        const res = await initiateCoursePayment(dataForGenerate);
        console.log("res", res);
        localStorage.setItem("orderId", res?.orderId);

        // setInitiatePaymnetDetails(res?.data);

        // setVerifyCouponResponse("");
        window.location.href = res?.paymentUrl;
      // } else {
      //   freePurchaseCourses(course?.id);
      //   setTimeout(() => {
      //     localStorage.setItem('index', 1)
      //     navigate("/learning/my-courses");
      //   }, 1500);
      // }
    };
  
  return (
    <div className={`fixed inset-0 bg-black/50 flex justify-center items-center z-50 ${isOpen ? 'block' : 'hidden'}`}>
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4">
          <h1 className="text-2xl font-bold">Checkout</h1>
          <button className="text-xl font-semibold" onClick={onClose}>&times;</button>
        </div>

        {/* Spacer */}
        <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Card */}
          <div className="border rounded-lg p-4 space-y-4">
            <div className="w-full h-40 relative">
              <Image
                src={batchDetails.banner}
                alt="Course Image"
                width={515}
                height={290}
                className="rounded-xl w-full object-cover"
              />
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-800">
              {batchDetails?.batchName ?? ""}
              </h2>
              <span className="text-lg font-bold text-gray-800">₹{Math.round(selectedValidity?.salePrice)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <p>Batch Valid for 6 months Till Dec 02, 2025</p>
              <button className="text-orange-600 hover:underline" >Change Validity</button>
            </div>
          </div>

          {/* Right Card */}
          <div className="border rounded-lg p-4 space-y-4">
            <h2 className="text-lg font-semibold">Payment Summary</h2>
            <hr />
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span>Total Amount</span>
                <span>₹{Math.round(selectedValidity?.regularPrice) || 0}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-₹{Math.round(((selectedValidity?.regularPrice - selectedValidity?.salePrice)))} ({Math.round(((selectedValidity?.regularPrice - selectedValidity?.salePrice) / selectedValidity?.regularPrice) * 100)}% OFF)</span>
              </div>
              <div className="flex items-center border rounded px-2 py-1 justify-between">
                <span className="text-gray-500">Have Coupon code?</span>
                <button className="text-orange-600 hover:underline text-sm">Apply</button>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-base">
                <span>Payable Amount</span>
                <span>₹{Math.round(selectedValidity?.salePrice)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Make Payment Button */}
        <div className="text-center mt-4">
          <button 
            onClick={makePayment}
          className="bg-orange-600 text-white px-6 py-2 rounded-md text-lg font-medium hover:bg-orange-700 cursor-pointer">
            MAKE PAYMENT
          </button>
        </div>
        
      </div>
      
    </div>
  );
};

export default Enroll;