import React from "react";
import { Star, Calendar, ArrowRight } from "lucide-react";

import client1 from "../client1.jpg";
import client2 from "../client2.jpg";
import client3 from "../client3.jpg";

export default function Testimonials() {
  const testimonials = [
    {
      image: client1,
      name: "Riya Patel",
      role: "Happy Client",
      review:
        "Neha's Events made our wedding a dream come true. Everything was beyond our expectations!",
    },
    {
      image: client2,
      name: "Priya Shah",
      role: "Happy Client",
      review:
        "The birthday party they planned for my daughter was amazing. Highly recommended!",
    },
    {
      image: client3,
      name: "Amit Mehta",
      role: "Happy Client",
      review:
        "Very professional team and great management. Our corporate event was a huge success.",
    },
  ];

  return (
    <section id="testimonials" className="bg-gradient-to-r from-purple-950 via-purple-900 to-black py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <p className="text-yellow-500 uppercase tracking-widest text-center font-semibold">
          Testimonials
        </p>

        <h2 className="text-white text-3xl md:text-5xl font-bold text-center mt-3">
          What Our Clients Say
        </h2>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-14">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 hover:scale-105 transition duration-500"
            >

              {/* Stars */}

              <div className="flex text-yellow-400 mb-6">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
              </div>

              <p className="text-gray-200 leading-8">
                {item.review}
              </p>

              <div className="flex items-center mt-8">

                <img
                  src={item.image}
                  alt=""
                  className="w-14 h-14 rounded-full object-cover border-2 border-yellow-500"
                />

                <div className="ml-4">
                  <h3 className="text-white text-xl font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-300">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

        {/* CTA */}

        <div className="mt-16 bg-gradient-to-r from-purple-800 to-purple-700 rounded-2xl px-10 py-8 flex flex-col lg:flex-row items-center justify-between">

          <div className="flex items-center">

            <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center">

              <Calendar className="text-white" size={30} />

            </div>

            <div className="ml-6">

              <h2 className="text-white text-3xl font-bold">
                Let's Make Your Dream Event Come True
              </h2>

              <p className="text-gray-200 mt-2">
                Book with us now and get the best experience ever.
              </p>

            </div>

          </div>

          <button className="mt-6 lg:mt-0 bg-yellow-500 hover:bg-yellow-600 transition px-8 py-4 rounded-lg text-white font-semibold flex items-center gap-3">

            Book An Event Now

            <ArrowRight size={20} />

          </button>

        </div>

      </div>

    </section>
  );
}