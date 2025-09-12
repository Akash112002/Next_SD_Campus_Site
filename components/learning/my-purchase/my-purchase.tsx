'use client'

import React, { useEffect, useState } from 'react'
import { getMyPurchase } from '@/actions/home'
import useFetch from '@/hooks/use-fetch'
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, BookOpen } from "lucide-react";

const MyPurchases = () => {
  // const [purchases, setPurchases] = useState([])
  const { loading, data: purchaseData, fn: fnGetMyPurchases } = useFetch(getMyPurchase)

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        await fnGetMyPurchases()
      } catch (err) {
        console.error('Error fetching purchases:', err)
      }
    }
    fetchPurchases()
  }, [])

  console.log("purchase", purchaseData)

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="absolute inset-0 bg-[url('/images/bg.jpg')] bg-cover bg-center opacity-20 -z-10"></div>
      <h2 className="text-3xl font-bold text-center text-brown-700 mb-8">My Purchases</h2>

      {loading && (
        <p className="text-center text-gray-500">Loading purchases...</p>
      )}

      {!loading && Array.isArray(purchaseData) && purchaseData.length === 0 && (
        <div className="text-center bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-shadow">
          <p className="font-bold mb-8">No Purchases Found, Click Below Buttons to Explore</p>

          <div className="flex flex-col items-center gap-4">
            <Card className="cursor-pointer hover:shadow-md transition">
              <Link href="http://localhost:3111/school-entrance-exams">
                <CardContent className="flex items-center justify-between px-6">
                  <div className="flex items-center gap-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium"> Explore Courses</p>
                    </div>
                  </div>
                  <ChevronRight className="text-muted-foreground" />
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {purchaseData?.map((item: any, index: number) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition-shadow"
          >
            <img
              src={item?.batchDetails?.banner?.[0]?.fileLoc}
              alt={`Order ${item?.userOrderId}`}
              loading="lazy"
              className="w-full h--full object-cover rounded-md mb-4"
            />

            <p className="mb-2 font-semibold">
              <span className="text-black">Order ID: </span>
              <span className="text-orange-600">{item?.userOrderId}</span>
            </p>
            <p className="mb-2 font-semibold">
              <span className="text-black">Batch Name: </span>
              <span className="text-orange-600">{item?.batchDetails?.batchName}</span>
            </p>
            <p className="mb-2 font-semibold">
              <span className="text-black">Amount: </span>
              <span className="text-orange-600">{item?.amount}</span>
            </p>
            <p className="mb-2 font-semibold">
              <span className="text-black">Payment Status: </span>
              <span className="text-orange-600">{item?.paymentStatus}</span>
            </p>
            <p className="mb-2 text-center text-md font-semibold flex flex-col   gap-4">
              <a
                href={item?.invoice?.[0]?.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-orange-600 text-white px-2 py-1 rounded hover:bg-orange-700 transition cursor-pointer"
              >
                View Invoice
              </a>
              <a
                href={`/learning/my-courses/c/${item?.batchDetails?.batchSlug}`}
                // target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-orange-600 text-white px-2 py-1 rounded hover:bg-orange-700 transition cursor-pointer"
              >
                Let's Study
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyPurchases