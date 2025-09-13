import Image from "next/image";
import PlansLoader from "@/components/custom/PlansLoader";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-6 text-blue-600">
          Welcome to Travlo
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          Discover and book your next adventure with ease.
        </p>
        <PlansLoader />
      </main>
    </div>
  );
}
