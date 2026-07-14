import React from "react";
import google from "../googlee.png";
import amazon from "../amazonologo.png";
import tata from "../tata.png";
import infosys from "../infosys.png";
import reliance from "../reliance.png";
import wedding from "../weddingwire.png";

export default function Eventcard() {
  const companies = [
    { image: google, alt: "Google" },
    { image: amazon, alt: "Amazon" },
    { image: tata, alt: "Tata" },
    { image: infosys, alt: "Infosys" },
    { image: reliance, alt: "Reliance" },
    { image: wedding, alt: "WeddingWire" },
  ];

  return (
    <section className="relative z-20 -mt-10 sm:-mt-12 lg:-mt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl lg:rounded-3xl shadow-xl border border-gray-200 py-5 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-10">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

          <p className="text-gray-500 font-semibold text-base whitespace-nowrap">
            Trusted By
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex items-center justify-center gap-6 sm:gap-8 lg:gap-12 w-full">
            {companies.map((company, index) => (
              <img
                key={index}
                src={company.image}
                alt={company.alt}
                className="h-8 sm:h-10 lg:h-12 w-auto mx-auto object-contain hover:scale-110 transition duration-300"
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}