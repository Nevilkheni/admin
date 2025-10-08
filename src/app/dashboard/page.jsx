
"use client";
import React from "react";
import { FiLayers } from "react-icons/fi";
import { LuShoppingCart } from "react-icons/lu";
import { FaRegCreditCard } from "react-icons/fa";

export default function DashboardOverview() {
  return (
    <main className="w-full max-w-[1350px] mx-auto">
      <h1 className="text-2xl py-8 font-semibold">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-start">
        <div className="bg-[#0d9488]  text-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[210px] ">
          <div className="mb-2">
            <FiLayers size={30} />
          </div>
          <h3 className="text-lg font-medium">Today Orders</h3>
          <p className="text-2xl font-bold mt-1">$0.00</p>
          <div className="mt-3 flex text-sm opacity-90 space-y-0.5 text-center">
            <p>Cash : $0.00</p>
            <p>Card : $0.00</p>
            <p>Credit : $0.00</p>
          </div>
        </div>

        <div className="bg-[#fb923c] text-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[210px]">
          <div className="mb-2">
            <FiLayers size={30} />
          </div>
          <h3 className="text-lg font-medium">Yesterday Orders</h3>
          <p className="text-2xl font-bold mt-1">$0.00</p>
          <div className="mt-3 flex text-sm opacity-90 space-y-0.5 text-center">
            <p>Cash : $0.00</p>
            <p>Card : $0.00</p>
            <p>Credit : $0.00</p>
          </div>
        </div>

        <div className="bg-[#3b82f6] text-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[210px]">
          <div className="mb-2">
            <LuShoppingCart size={30} />
          </div>
          <h3 className="text-lg font-medium">This Month</h3>
          <p className="text-2xl font-bold mt-1">$1037.85</p>
          <div className="mt-3  text-sm opacity-90 space-y-0.5 text-center">
            
          </div>
        </div>

        <div className="bg-[#0891b2] text-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[210px]">
          <div className="mb-2">
            <FaRegCreditCard size={30} />
          </div>
          <h3 className="text-lg font-medium">Last Month</h3>
          <p className="text-2xl font-bold mt-1">$26529.86</p>
          <div className="mt-3 flex text-sm opacity-90 space-y-0.5 text-center">
          
          </div>
        </div>

        <div className="bg-[#059669] text-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[210px]">
          <div className="mb-2">
            <FaRegCreditCard size={30} />
          </div>
          <h3 className="text-lg font-medium">All-Time Sales</h3>
          <p className="text-2xl font-bold mt-1">$1077177.73</p>
          <div className="mt-3 flex text-sm opacity-90 space-y-0.5 text-center">
          
          </div>
        </div>
      </div>
    </main>
  );
}
