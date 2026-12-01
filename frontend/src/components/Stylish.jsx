import React from "react";
import { assets } from "../assets/assets";

const Stylish = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Left Big Card */}
        <div className="relative overflow-hidden rounded-lg bg-gray-100 group">
          <img
            src={assets.style1}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="absolute left-8 top-1/2 -translate-y-1/2">
            <p className="text-2xl font-medium text-gray-800">
              Discount
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              50% OFF
            </h2>

            <p className="text-2xl font-medium text-gray-800 mt-2">
              Women <br /> Collection
            </p>

            <button className="mt-5 bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-md text-sm font-medium transition-all duration-300">
              SHOP NOW
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col gap-6">

          {/* Top Card */}
          <div className="relative overflow-hidden rounded-lg bg-pink-200 group">
            <img
              src={assets.style2}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute left-8 top-1/2 -translate-y-1/2">
              <p className="text-2xl font-medium">
                Up to
              </p>

              <h2 className="text-4xl font-bold">
                15% OFF
              </h2>

              <p className="text-2xl font-medium mt-2">
                Trendy <br /> Fashion
              </p>

              <button className="mt-5 bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-md text-sm font-medium transition-all duration-300">
                SHOP NOW
              </button>
            </div>
          </div>

          {/* Bottom Card */}
          <div className="relative overflow-hidden rounded-lg bg-cyan-100 group">
            <img
              src={assets.style3}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute left-8 top-1/2 -translate-y-1/2">
              <p className="text-2xl font-medium">
                Flat
              </p>

              <h2 className="text-4xl font-bold">
                30% OFF
              </h2>

              <p className="text-2xl font-medium mt-2">
                Stylish <br /> Jacket
              </p>

              <button className="mt-5 bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-md text-sm font-medium transition-all duration-300">
                SHOP NOW
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Stylish;