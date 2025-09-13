"use client";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { getPlans, setFilters } from "@/store/plansSlice";
import { addToCart } from "@/store/cartSlice";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LoginDialog from "./LoginDialog";

export default function PlansLoader() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const { plans, loading, error, filters, total } = useSelector(
    (state: RootState) => state.plans
  );
  console.log("plans", plans);

  useEffect(() => {
    dispatch(getPlans(filters));
  }, [dispatch, filters]);

  // Example filter change handler
  // const handleFilterChange = (newFilters) => dispatch(setFilters(newFilters));

  const handleAddToCart = (plan: any) => {
    const isLoggedIn = typeof window !== "undefined" && !!localStorage.getItem("jwt");
    if (!isLoggedIn) {
      setShowLoginDialog(true);
      return;
    }
    dispatch(
      addToCart({
        _id: plan._id,
        title: plan.title,
        price: plan.price,
        image: plan.image,
      })
    );
  };

  return (
    <div>
      <LoginDialog
        open={showLoginDialog}
        onClose={() => setShowLoginDialog(false)}
        onSuccess={() => setShowLoginDialog(false)}
      />
      {loading && <div className="text-center py-8">Loading plans...</div>}
      {error && <div className="text-center text-red-500 py-8">{error}</div>}
      {!loading && plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <img
            src="/nodata.svg"
            alt="No data found"
            className="w-48 h-48 mb-4"
          />
          <p className="text-gray-500 text-lg">No plans found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan._id} className="p-0 overflow-hidden flex flex-col">
              <div className="h-48 w-full relative">
                <Image
                  src={
                    plan.image.startsWith("http")
                      ? plan.image
                      : `http://localhost:5000/uploads/${plan.image}`
                  }
                  alt={plan.title}
                  width={400}
                  height={192}
                  className="object-cover w-full h-full"
                  unoptimized
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                <p className="text-gray-600 mb-1">{plan.description}</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {plan.tags.map((tag: string, idx: number) => (
                    <Badge key={idx} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-semibold text-blue-600">
                    ₹{plan.price}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAddToCart(plan)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      {/* Pagination controls and filter UI to be added here */}
    </div>
  );
}
