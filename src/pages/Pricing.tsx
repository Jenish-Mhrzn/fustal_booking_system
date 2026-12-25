import { useEffect, useState } from "react";
import GridBox from "../components/GridBox";
import PageHeader from "../components/PageHeader";
import { extras } from "../data";
import axios from "axios";
import type { Price } from "../components/PricingBox";
import PricingBox from "../components/PricingBox";
import { fetchPrice } from "../api/pricingApi";
import Footer from "../components/Footer";

const Pricing = () => {
  const [prices, setPrices] = useState<Price[]>([]);

  useEffect(() => {
    const getPrices = async () => {
      const data = await fetchPrice();
      setPrices(data);
    };
    getPrices();
  }, []);
  return (
    <div>
      <PageHeader
        title="Pricing"
        text="Simple plans for every kind of player"
        description="Pay per game. Transparent pricing, no hidden fees, and instant confirmation every time."
      />
      <PricingBox prices={prices} />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* extraaa info for pricing */}
          <div className="grid gap-4 sm:grid-cols-3">
            {extras.map((extra) => (
              <GridBox key={extra.title} {...extra} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Pricing;
