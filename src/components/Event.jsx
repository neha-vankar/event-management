import React from "react";
import event from "../events.png";
import { Trophy, Star, Calendar } from "lucide-react";

export default function Event() {
  const cards = [
    {
      number: "500+",
      text: "Events Completed",
      icon: Trophy,
    },
    {
      number: "4.9/5",
      text: "Client Rating",
      icon: Star,
    },
    {
      number: "15+",
      text: "Years Experience",
      icon: Calendar,
    },
  ];

  return (
    <section id="home" className="relative w-full min-h-screen">
      {/* Background Image */}
      <img
        src={event}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-10 min-h-screen flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="text-white max-w-2xl text-center lg:text-left">
          <h1 className="font-bold leading-tight text-4xl sm:text-5xl lg:text-6xl">
            We Plan. You Celebrate.
            <br />
            Memories Forever
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-200">
            From weddings to birthdays and corporate events, baby showers
            and anniversaries, we create unforgettable memories.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
            <button className="bg-yellow-500 hover:bg-yellow-600 transition px-8 py-3 rounded-lg text-lg font-semibold">
              Book An Event
            </button>

            <button className="border-2 border-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition">
              Explore Events
            </button>
          </div>
        </div>

        {/* Right Cards */}
        <div className="w-full lg:w-auto flex flex-col gap-5">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className="flex items-center gap-4 bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-5 w-full sm:w-80"
              >
                <div className="w-14 h-14 rounded-full bg-yellow-500 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-white w-7 h-7" />
                </div>

                <div>
                  <h2 className="text-white text-2xl sm:text-3xl font-bold">
                    {card.number}
                  </h2>

                  <p className="text-gray-300 text-sm sm:text-base">
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}