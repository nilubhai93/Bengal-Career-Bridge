import React from 'react';

export default function SeoOverview() {
  return (
    <section
      aria-labelledby="seo-overview-heading"
      className="border-t border-slate-200/80 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="seo-overview-heading"
          className="text-2xl font-bold tracking-tight text-[#0B2A63] sm:text-3xl"
        >
          Technical Training and Skill Development in Kolkata
        </h2>
        <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F5C518]" aria-hidden="true" />
        <p className="mt-5 text-sm leading-relaxed text-[#172B4D] sm:text-base">
          Bengal Career Bridge is focused on industry-oriented technical education and skill
          development in Kolkata, West Bengal. Explore training opportunities in Mechanical,
          Electrical and Electronics fields, along with emerging technologies such as Electric
          Vehicles (EV), Solar Energy and Battery Technology.
        </p>
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          Our learning approach focuses on practical technical knowledge and industry-relevant
          skills to help students and aspiring technicians prepare for future career opportunities
          in engineering and green technology sectors.
        </p>
      </div>
    </section>
  );
}
