import React from "react";
import { useNavigate } from "react-router-dom";


const BookSpot = () => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/auth/signup")}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate("/auth/signup");
        }
      }}
      className="relative w-full min-h-screen h-auto overflow-hidden flex items-center justify-center cursor-pointer pt-10 pb-20"
    >
      <picture className="block w-full h-full border-2 border-[#5DC9DE]">
        <source
          media="(max-width: 767px)"
          srcSet="/assets/images/bookSpotBg-mobile.webp"
        />

        <img
          src="/assets/images/bookSpotBg.webp"
          alt="Networking Collaboration Platform"
          className="block w-full h-auto min-h-screen object-fill"
        />
      </picture>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center text-white">
        {/* Your content here */}
      </div>
    </div>
  );
};

export default BookSpot;
