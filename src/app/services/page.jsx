"use client";

import ServiceCard from "@/components/ServiceCard";

export default function ServicesPage() {
  const services = [
    {
      title: "Home Cleaning",
      description:
        "Professional deep cleaning for your entire home, including kitchen, bathrooms, and living areas.",
      imageUrl: "/images/cleaning.jpg",
      slug: "home-cleaning",
    },
    {
      title: "AC Repair & Service",
      description:
        "Expert AC repair, gas refilling, and annual maintenance to keep you cool all year round.",
      imageUrl: "/images/ac-repair.jpg",
      slug: "ac-repair",
    },
    {
      title: "General Household Work",
      description:
        "All-around household assistance including furniture assembly, shifting help, and daily chores.",
      imageUrl: "/images/household.jpg",
      slug: "household-work",
    },
    {
      title: "Plumbing Services",
      description:
        "Fix leaking taps, clogged drains, pipe installation, and bathroom fixture repairs.",
      imageUrl: "/images/plumbing.jpg",
      slug: "plumbing",
    },
    {
      title: "Electrical Services",
      description:
        "Wiring, switchboard repair, light fixture installation, and electrical safety checks.",
      imageUrl: "/images/electrical.jpg",
      slug: "electrical",
    },
    {
      title: "Carpentry Services",
      description:
        "Furniture repair, custom woodwork, door/window fixes, and cabinet installation.",
      imageUrl: "/images/carpentry.jpg",
      slug: "carpentry",
    },
    {
      title: "Painting Services",
      description:
        "Interior and exterior painting, wall texture, waterproofing, and color consultation.",
      imageUrl: "/images/painting.jpg",
      slug: "painting",
    },
    {
      title: "Pest Control",
      description:
        "Complete pest elimination for cockroaches, rats, termites, mosquitoes, and bed bugs.",
      imageUrl: "/images/pest-control.jpg",
      slug: "pest-control",
    },
    {
      title: "Appliance Repair",
      description:
        "Repair for washing machines, refrigerators, microwaves, and other home appliances.",
      imageUrl: "/images/appliance-repair.jpg",
      slug: "appliance-repair",
    },
    {
      title: "Water Purifier Service",
      description:
        "RO service, filter replacement, installation, and maintenance of water purifiers.",
      imageUrl: "/images/water-purifier.jpg",
      slug: "water-purifier",
    },
    {
      title: "Geyser Installation & Repair",
      description:
        "Geyser installation, repair, descaling, and thermostat replacement services.",
      imageUrl: "/images/geyser.jpg",
      slug: "geyser",
    },
    {
      title: "Computer Repair",
      description:
        "Laptop servicing, software installation, virus removal, and hardware upgrades.",
      imageUrl: "/images/computer-repair.jpg",
      slug: "computer-repair",
    },
    {
      title: "TV & Home Theater Setup",
      description:
        "Smart TV installation, home theater setup, and audio-video system installation.",
      imageUrl: "/images/tv-installation.jpg",
      slug: "tv-installation",
    },
    {
      title: "CCTV Installation",
      description:
        "Professional CCTV camera installation, setup, and maintenance for home security.",
      imageUrl: "/images/cctv.jpg",
      slug: "cctv",
    },
    {
      title: "Car Cleaning & Detailing",
      description:
        "Interior deep cleaning, exterior polishing, and complete car detailing services.",
      imageUrl: "/images/car-cleaning.jpg",
      slug: "car-cleaning",
    },
    {
      title: "Gardening Services",
      description:
        "Lawn maintenance, plant care, gardening, and landscape design for your home.",
      imageUrl: "/images/gardening.jpg",
      slug: "gardening",
    },
    {
      title: "Baby Sitting",
      description:
        "Professional child care services for working parents and occasional babysitting needs.",
      imageUrl: "/images/babysitting.jpg",
      slug: "babysitting",
    },
    {
      title: "Elderly Care",
      description:
        "Companionship, medication assistance, and daily care for senior citizens.",
      imageUrl: "/images/elderly-care.jpg",
      slug: "elderly-care",
    },
    {
      title: "Cook Services",
      description:
        "Professional cooks for daily meals, special occasions, and dietary-specific cooking.",
      imageUrl: "/images/cook.jpg",
      slug: "cook",
    },
    {
      title: "Driver Services",
      description:
        "Professional drivers for daily commute, long trips, and occasional driving needs.",
      imageUrl: "/images/driver.jpg",
      slug: "driver",
    },
    {
      title: "Home Tuition",
      description:
        "Private tutors for all subjects and grades, including special education needs.",
      imageUrl: "/images/tuition.jpg",
      slug: "tuition",
    },
    {
      title: "Yoga & Fitness Training",
      description:
        "Personal yoga instructors and fitness trainers for home sessions.",
      imageUrl: "/images/yoga.jpg",
      slug: "yoga",
    },
    {
      title: "Beauty Services",
      description:
        "At-home beauty treatments including facials, manicure, pedicure, and hair styling.",
      imageUrl: "/images/beauty.jpg",
      slug: "beauty",
    },
    {
      title: "Salon at Home",
      description:
        "Professional hair cutting, styling, coloring, and grooming services at your doorstep.",
      imageUrl: "/images/salon.jpg",
      slug: "salon",
    },
    {
      title: "Massage Therapy",
      description:
        "Professional therapeutic massage for relaxation, pain relief, and wellness.",
      imageUrl: "/images/massage.jpg",
      slug: "massage",
    },
    {
      title: "Pet Care Services",
      description:
        "Pet grooming, veterinary assistance, dog walking, and pet sitting services.",
      imageUrl: "/images/pet-care.jpg",
      slug: "pet-care",
    },
    {
      title: "Event Planning",
      description:
        "Complete event management for birthdays, anniversaries, and special occasions.",
      imageUrl: "/images/event-planning.jpg",
      slug: "event-planning",
    },
    {
      title: "Catering Services",
      description:
        "Home-cooked meals and catering for parties, events, and daily dining.",
      imageUrl: "/images/catering.jpg",
      slug: "catering",
    },
    {
      title: "Packers & Movers",
      description:
        "Professional packing, loading, transportation, and unpacking services for relocation.",
      imageUrl: "/images/movers.jpg",
      slug: "movers",
    },
    {
      title: "Interior Design",
      description:
        "Home interior design consultation, space planning, and decor suggestions.",
      imageUrl: "/images/interior-design.jpg",
      slug: "interior-design",
    },
    {
      title: "Modular Kitchen",
      description:
        "Custom modular kitchen design, installation, and renovation services.",
      imageUrl: "/images/kitchen.jpg",
      slug: "kitchen",
    },
    {
      title: "Bathroom Renovation",
      description:
        "Complete bathroom makeover including tiling, fixture replacement, and waterproofing.",
      imageUrl: "/images/bathroom-renovation.jpg",
      slug: "bathroom-renovation",
    },
    {
      title: "False Ceiling",
      description:
        "Gypsum, POP, and wooden false ceiling installation and repair services.",
      imageUrl: "/images/false-ceiling.jpg",
      slug: "false-ceiling",
    },
    {
      title: "Flooring Services",
      description:
        "Tile laying, marble polishing, wooden flooring, and epoxy floor coating.",
      imageUrl: "/images/flooring.jpg",
      slug: "flooring",
    },
    {
      title: "Water Tank Cleaning",
      description:
        "Professional overhead and underground water tank cleaning and disinfection.",
      imageUrl: "/images/water-tank.jpg",
      slug: "water-tank",
    },
    {
      title: "Solar Panel Installation",
      description:
        "Residential solar panel installation, maintenance, and repair services.",
      imageUrl: "/images/solar.jpg",
      slug: "solar",
    },
    {
      title: "Home Automation",
      description:
        "Smart home setup including lighting control, security systems, and IoT devices.",
      imageUrl: "/images/home-automation.jpg",
      slug: "home-automation",
    },
    {
      title: "Document Services",
      description:
        "Document printing, scanning, laminating, and professional documentation assistance.",
      imageUrl: "/images/document.jpg",
      slug: "document",
    },
    {
      title: "Notary Services",
      description:
        "Mobile notary services for document attestation and legal certification.",
      imageUrl: "/images/notary.jpg",
      slug: "notary",
    },
  ];

  // Group services by category for better organization
  const serviceCategories = [
    {
      name: "Home Maintenance & Repair",
      services: services.slice(0, 8),
    },
    {
      name: "Appliance & Electronics",
      services: services.slice(8, 14),
    },
    {
      name: "Personal & Care Services",
      services: services.slice(14, 27),
    },
    {
      name: "Home Improvement & Renovation",
      services: services.slice(27, 36),
    },
    {
      name: "Professional Services",
      services: services.slice(36),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover comprehensive home services tailored to your needs. From
            repairs to personal care, we connect you with trusted professionals
            for all your household requirements.
          </p>
        </div>

        {/* Services by Category */}
        {serviceCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-500 inline-block">
              {category.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.services.map((service) => (
                <ServiceCard key={service.slug} {...service} />
              ))}
            </div>
          </div>
        ))}

        {/* Call to Action */}
        {/* <div className="text-center mt-12 bg-blue-600 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-6 opacity-90">
            We're constantly expanding our services. Contact us for any
            specialized requirements.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
            Contact Support
          </button>
        </div> */}
      </div>
    </div>
  );
}
