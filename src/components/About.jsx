import React from "react";

import about1 from "../about1.jpg";
import about2 from "../about2.jpg";
import about3 from "../about3.jpg";

import {
  Users,
  CalendarCheck,
  Briefcase,
  Award,
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <p className="text-yellow-600 uppercase font-semibold tracking-widest">
            About Us
          </p>

          <h2 className="text-3xl sm:text-6xl font-bold mt-4 leading-tight">
            We Are The Best
            <br />
            <span className="text-yellow-600">
              Event Planners
            </span>
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            We turn your dream events into reality with creativity,
            precision and passion. Every detail matters to us.
          </p>

          {/* Statistics */}

          <div className="grid grid-cols-4 gap-6 mt-12">

            <div className="text-center">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="text-yellow-600" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mt-4">
                1500+
              </h3>

              <p className="text-gray-500">
                Happy Clients
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                <CalendarCheck className="text-yellow-600" />
              </div>

              <h3 className="text-2xl md:text-3xl  font-bold mt-4">
                500+
              </h3>

              <p className="text-gray-500">
                Events Done
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                <Briefcase className="text-yellow-600" />
              </div>

              <h3 className="text-2xl md:text-3xl  font-bold mt-4">
                100+
              </h3>

              <p className="text-gray-500">
                Expert Team
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="text-yellow-600" />
              </div>

              <h3 className="text-2xl md:text-3xl  font-bold mt-4">
                15+
              </h3>

              <p className="text-gray-500">
                Years Exp.
              </p>
            </div>

          </div>

          <button className="mt-10 bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg transition">
            Learn More About Us →
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <img
            src={about1}
            alt=""
            className="rounded-xl col-span-1 row-span-2 h-full object-cover"
          />

          <img
            src={about2}
            alt=""
            className="rounded-xl h-52 object-cover"
          />

          <img
            src={about3}
            alt=""
            className="rounded-xl h-52 object-cover"
          />

        </div>

      </div>

    </section>
  );
}