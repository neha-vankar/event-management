import React from "react";

import wedding from "../wedding.jpg";
import birthday from "../birthday.jpg";
import baby from "../babyshower.jpg";
import corporate from "../corporate.jpg";
import anniversary from "../anniversary.jpg";
import festival from "../festival.jpg";

import {
  Heart,
  Gift,
  Baby,
  Briefcase,
  Sparkles,
  PartyPopper,
  ArrowRight,
} from "lucide-react";

export default function Services() {

  const services = [
    {
      title: "Wedding Events",
      image: wedding,
      description: "Make your big day magical with our beautiful setups.",
      icon: Heart,
    },
    {
      title: "Birthday Parties",
      image: birthday,
      description: "From kids to adults, we create unforgettable birthdays.",
      icon: Gift,
    },
    {
      title: "Baby Showers",
      image: baby,
      description: "Celebrate new beginnings with love and joy.",
      icon: Baby,
    },
    {
      title: "Corporate Events",
      image: corporate,
      description: "Professional events that leave a lasting impression.",
      icon: Briefcase,
    },
    {
      title: "Anniversary",
      image: anniversary,
      description: "Celebrate your special moments with elegance.",
      icon: Sparkles,
    },
    {
      title: "Festival Events",
      image: festival,
      description: "From festivals to cultural events, we do it all.",
      icon: PartyPopper,
    },
  ];

  return (
    <section id="services" className="py-1 bg-white scroll-mt-28">

      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-yellow-600 uppercase tracking-widest font-semibold">
          Our Services
        </p>

        <h2 className="text-center text-3xl md:text-6xl font-bold mt-3">
          What We Do
        </h2>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-16">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition duration-500"
              >

                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6 relative">

                  <div className="absolute -top-8 left-6 w-16 h-16 rounded-full bg-yellow-100 border-4 border-white flex items-center justify-center">

                    <Icon className="text-yellow-600" />

                  </div>

                  <h3 className="text-2xl font-bold mt-10">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 mt-4 leading-7">
                    {service.description}
                  </p>

                  <button className="mt-6 flex items-center gap-2 text-yellow-600 font-semibold hover:gap-4 transition-all">
                    Read More
                    <ArrowRight size={18}/>
                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}