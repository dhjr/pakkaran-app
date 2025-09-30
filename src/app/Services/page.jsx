"use client";

import ServiceCard from "@/components/ServiceCard";

export default function ServicesPage() {
  const services = [
    {
      title: "Home Cleaning",
      description: "Thorough cleaning service for your home or flat.",
      imageUrl: "/images/cleaning.jpg",
      slug: "home-cleaning",
    },
    {
      title: "AC Repair",
      description: "AC not cooling? Our experts can fix it quickly.",
      imageUrl: "/images/ac-repair.jpg",
      slug: "ac-repair",
    },
    {
      title: "Household Work",
      description: "General household chores and assistance.",
      imageUrl: "/images/household.jpg",
      slug: "household-work",
    },
    {
      title: "Plumbing Services",
      description: "Leaky faucet? Our plumbers are ready to help.",
      imageUrl: "/images/plumbing.jpg",
      slug: "plumbing",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Services</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.slug} {...service} />
        ))}
      </div>
    </div>
  );
}
