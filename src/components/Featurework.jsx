import React from "react";

import work1 from "../work1.jpg";
import work2 from "../work2.jpg";
import work3 from "../work3.jpg";
import work4 from "../work4.jpg";
import work5 from "../work5.jpg";

export default function FeaturedWorks() {

  const works = [
    work1,
    work2,
    work3,
    work4,
    work5,
  ];

  return (
    <section id="gallery" className="py-4 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center uppercase tracking-widest text-yellow-600 font-semibold">
          Featured Works
        </p>

        <h2 className="text-center text-3xl md:text-5xl font-bold mt-3 mb-14">
          Some Of Our Best Works
        </h2>

        <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">

          {works.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg group cursor-pointer"
            >
              <img
                src={image}
                alt="Event"
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}