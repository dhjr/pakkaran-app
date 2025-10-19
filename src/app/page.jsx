"use client";

export default function Page() {
  return (
    <main>
      <div className="mt-16 text-center">
        <h2 className="text-4xl font-extrabold text-green-700">
          Your Trusted Partner for Home Services in Kerala
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
          Book affordable, reliable, and verified professionals for your home —
          from AC repair to deep cleaning, all at your fingertips.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="bg-white p-6 shadow rounded-xl">
            <h3 className="text-lg font-semibold text-green-600">
              Wide Range of Services
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              From plumbing to appliance repair, get everything done easily.
            </p>
          </div>
          <div className="bg-white p-6 shadow rounded-xl">
            <h3 className="text-lg font-semibold text-green-600">
              Vetted Professionals
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              We connect you only with background-verified and experienced
              service providers.
            </p>
          </div>
          <div className="bg-white p-6 shadow rounded-xl">
            <h3 className="text-lg font-semibold text-green-600">
              Easy Online Booking
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              Select a service, pick a time slot, and confirm — it's that
              simple.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <a
            href="/services"
            className="inline-block bg-green-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-green-700"
          >
            View All Services
          </a>
        </div>
      </div>
    </main>
  );
}
