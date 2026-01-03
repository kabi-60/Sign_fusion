import React from "react";

const FeatureCard = ({ number, title, description, icon }) => {
  return (
    <div className="w-64 bg-white shadow-xl p-9 space-y-3 relative overflow-hidden">
      {/* Number Circle */}
      <div className="w-24 h-24 bg-[#2B788B] rounded-full absolute -right-5 -top-7 flex items-center justify-center">
        <p className="text-white text-2xl font-bold">{number}</p>
      </div>

      {/* Icon */}
      <div className="fill-[#2B788B] w-12">{icon}</div>

      {/* Title */}
      <h1 className="font-bold text-xl">{title}</h1>

      {/* Description */}
      <p className="text-sm text-zinc-500 leading-6">{description}</p>
    </div>
  );
};

export default FeatureCard;
