// src/utils/serviceUtils.js

export const validServiceSlugs = [
  "home-cleaning",
  "ac-repair",
  "plumbing",
  "electrical",
  "household-work",
  "carpentry",
  "painting",
  "pest-control",
  "appliance-repair",
  "water-purifier",
  "geyser",
  "computer-repair",
  "tv-installation",
  "cctv",
  "car-cleaning",
  "gardening",
  "babysitting",
  "elderly-care",
  "cook",
  "driver",
  "tuition",
  "yoga",
  "beauty",
  "salon",
  "massage",
  "pet-care",
  "event-planning",
  "catering",
  "movers",
  "interior-design",
  "kitchen",
  "bathroom-renovation",
  "false-ceiling",
  "flooring",
  "water-tank",
  "solar",
  "home-automation",
  "document",
  "notary",
];

export const serviceDisplayNames = {
  "home-cleaning": "Home Cleaning",
  "ac-repair": "AC Repair & Service",
  plumbing: "Plumbing Services",
  electrical: "Electrical Services",
  "household-work": "General Household Work",
  carpentry: "Carpentry Services",
  painting: "Painting Services",
  "pest-control": "Pest Control",
  "appliance-repair": "Appliance Repair",
  "water-purifier": "Water Purifier Service",
  geyser: "Geyser Installation & Repair",
  "computer-repair": "Computer Repair",
  "tv-installation": "TV & Home Theater Setup",
  cctv: "CCTV Installation",
  "car-cleaning": "Car Cleaning & Detailing",
  gardening: "Gardening Services",
  babysitting: "Baby Sitting",
  "elderly-care": "Elderly Care",
  cook: "Cook Services",
  driver: "Driver Services",
  tuition: "Home Tuition",
  yoga: "Yoga & Fitness Training",
  beauty: "Beauty Services",
  salon: "Salon at Home",
  massage: "Massage Therapy",
  "pet-care": "Pet Care Services",
  "event-planning": "Event Planning",
  catering: "Catering Services",
  movers: "Packers & Movers",
  "interior-design": "Interior Design",
  kitchen: "Modular Kitchen",
  "bathroom-renovation": "Bathroom Renovation",
  "false-ceiling": "False Ceiling",
  flooring: "Flooring Services",
  "water-tank": "Water Tank Cleaning",
  solar: "Solar Panel Installation",
  "home-automation": "Home Automation",
  document: "Document Services",
  notary: "Notary Services",
};

export function getServiceDisplayName(slug) {
  return (
    serviceDisplayNames[slug] ||
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}

export function isValidServiceSlug(slug) {
  return validServiceSlugs.includes(slug);
}
