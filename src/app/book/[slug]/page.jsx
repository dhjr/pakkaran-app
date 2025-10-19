// src/app/book/[slug]/page.jsx
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthCheck } from "@/hooks/useAuthCheck";
import {
  isValidServiceSlug,
  getServiceDisplayName,
} from "@/utils/serviceUtils";

export default function ServiceProvidersPage() {
  const params = useParams();
  const slug = params.slug;
  const router = useRouter();
  const { isAuthenticated, loading } = useAuthCheck();
  const [providers, setProviders] = useState([]);
  const [serviceLoading, setServiceLoading] = useState(true);

  // Validate service slug
  useEffect(() => {
    if (slug && !isValidServiceSlug(slug)) {
      router.push("/services");
      return;
    }
  }, [slug, router]);

  useEffect(() => {
    if (isAuthenticated && slug && isValidServiceSlug(slug)) {
      const fetchProviders = async () => {
        setServiceLoading(true);
        try {
          // TODO: Replace with your actual API endpoint
          // For now, using mock data
          setTimeout(() => {
            // Mock providers data - you'll replace this with actual API call
            const mockProviders = [
              {
                id: 1,
                name: "Professional Service Provider",
                rating: 4.5,
                experience: "3 years",
                hourly_rate: 300,
                bio: "Experienced professional providing quality service with attention to detail and customer satisfaction.",
                services: [
                  "Deep Cleaning",
                  "Regular Maintenance",
                  "Eco-friendly Products",
                ],
                image: "/images/provider.jpg",
              },
              {
                id: 2,
                name: "Expert Solutions",
                rating: 4.8,
                experience: "5 years",
                hourly_rate: 400,
                bio: "Specialized in high-quality service delivery with certified professionals and guaranteed results.",
                services: [
                  "Premium Service",
                  "Quick Response",
                  "Quality Assurance",
                ],
                image: "/images/provider2.jpg",
              },
            ];
            setProviders(mockProviders);
            setServiceLoading(false);
          }, 1000);
        } catch (error) {
          console.error("Error fetching providers:", error);
          setProviders([]);
          setServiceLoading(false);
        }
      };

      fetchProviders();
    }
  }, [isAuthenticated, slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !slug || !isValidServiceSlug(slug)) {
    return null; // Will redirect automatically
  }

  const serviceTitle = getServiceDisplayName(slug);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {serviceTitle} Providers
          </h1>
          <p className="text-gray-600">
            Browse through our verified service providers for{" "}
            {serviceTitle.toLowerCase()}
          </p>
        </div>

        {serviceLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading providers...</p>
            </div>
          </div>
        ) : providers.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">
              No providers found for {serviceTitle.toLowerCase()} yet.
            </div>
            <p className="text-gray-400">
              Check back later or try another service.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <div
                key={provider.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl font-bold">
                        {provider.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold">{provider.name}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <span className="text-yellow-500">⭐</span>
                      <span className="ml-1 font-semibold">
                        {provider.rating}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {provider.experience}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {provider.bio}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Services Offered:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {provider.services.map((service, index) => (
                        <span
                          key={index}
                          className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-2xl font-bold text-green-600">
                        ₹{provider.hourly_rate}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">/hour</span>
                    </div>
                    <button
                      onClick={() => {
                        // You can implement contact functionality here
                        alert(
                          `Contact ${provider.name} at their provided contact details`
                        );
                      }}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Contact Provider
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
