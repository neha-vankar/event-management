import React from "react";
import wedding from "../rwedding.jpg";
import birthday from "../kids.jpg";
import corporate from "../Crpsummit.jpg";
import baby from "../babyswr.jpg";

import { Calendar, MapPin, ArrowRight, Search } from "lucide-react";

export default function UpcomingEvents() {
  const events = [
    {
      title: "Royal Wedding Expo",
      image: wedding,
      date: "12 Aug 2026",
      location: "Vadodara",
      category: "Wedding",
      seats: 120,
      price: "₹1999",
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Kids Carnival",
      image: birthday,
      date: "25 Aug 2026",
      location: "Ahmedabad",
      category: "Birthday",
      seats: 80,
      price: "₹999",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Corporate Summit 2026",
      image: corporate,
      date: "05 Sep 2026",
      location: "Surat",
      category: "Corporate",
      seats: 150,
      price: "₹1499",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Baby Shower Theme",
      image: baby,
      date: "15 Sep 2026",
      location: "Rajkot",
      category: "Baby Shower",
      seats: 60,
      price: "₹799",
      color: "bg-pink-100 text-pink-600",
    },
  ];

  return (
    <section id="events" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">



        <p className="text-center text-yellow-600 uppercase tracking-widest font-semibold">
          Upcoming Events
        </p>

        <h2 className="text-center text-3xl lg:text-5xl font-bold mt-2">
          Explore Our Upcoming Events
        </h2>


        <div className="flex flex-wrap justify-between items-center mt-12 gap-5">

          <div className="flex gap-3 flex-wrap">
            <button className="bg-yellow-500 text-white px-5 py-2 rounded-lg">
              All
            </button>

            <button className="border px-5 py-2 rounded-lg hover:bg-yellow-500 hover:text-white transition">
              Wedding
            </button>

            <button className="border px-5 py-2 rounded-lg hover:bg-yellow-500 hover:text-white transition">
              Birthday
            </button>

            <button className="border px-5 py-2 rounded-lg hover:bg-yellow-500 hover:text-white transition">
              Corporate
            </button>

            <button className="border px-5 py-2 rounded-lg hover:bg-yellow-500 hover:text-white transition">
              Festival
            </button>
          </div>


          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />

            <input
              type="text"
              placeholder="Search events..."
              className="border rounded-lg pl-10 pr-5 py-3 w-72 focus:outline-none"
            />
          </div>

        </div>

        {/* Event Cards */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-12">

          {events.map((event, index) => (

            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >

              <img
                src={event.image}
                alt={event.title}
                className="w-full h-56 object-cover hover:scale-105 transition duration-500"
              />

              <div className="p-5">

                <h3 className="text-2xl font-bold">
                  {event.title}
                </h3>

                <div className="flex justify-between text-gray-500 mt-4 text-sm">

                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {event.date}
                  </div>

                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    {event.location}
                  </div>

                </div>

                <div className="flex justify-between items-center mt-5">

                  <span className={`${event.color} px-3 py-1 rounded-full text-sm`}>
                    {event.category}
                  </span>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      Available Seats
                    </p>

                    <p className="font-bold">
                      {event.seats}
                    </p>
                  </div>

                </div>

                <div className="flex justify-between items-center mt-6">

                  <h2 className="text-2xl md:text-3xl font-bold">
                    {event.price}
                  </h2>

                  <button className="border border-yellow-500 text-yellow-600 px-5 py-2 rounded-lg hover:bg-yellow-500 hover:text-white transition">
                    View Details
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        <div className="text-center mt-12">

          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg flex items-center gap-2 mx-auto transition">
            View All Events
            <ArrowRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}