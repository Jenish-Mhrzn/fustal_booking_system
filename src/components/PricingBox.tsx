import { periods, pricingContent } from "../data";
import Button from "./Button";

export type Price = {
  id: number;
  day_type: "weekday" | "weekend";
  period: "morning" | "afternoon" | "evening";
  start_time: string;
  end_time: string;
  price: number;
};

type PricingProps = {
  prices: Price[];
};

const PricingBox = ({ prices }: PricingProps) => {
  return (
    <section className=" py-16 px-6 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {periods.map((period, index) => {
            const weekdayPrice = prices.find(
              (price) =>
                price.period === period.name.toLowerCase() &&
                price.day_type === "weekday",
            );

            const weekendPrice = prices.find(
              (price) =>
                price.period === period.name.toLowerCase() &&
                price.day_type === "weekend",
            );

            const isPopular = index === 1;

            return (
              <div
                key={period.name}
                className={`relative flex flex-col rounded-3xl border p-10 ${
                  isPopular
                    ? "border-emerald-500 bg-[#06251a]"
                    : "border-white/10 bg-[#080f0c]"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-bold text-black">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="text-2xl font-bold">{period.name}</h3>

                <p className="mt-3 text-gray-400">{period.description}</p>

                <p className="mt-4 text-sm text-gray-500">{period.time}</p>

                <div className="mt-3 space-y-5">
                  <div>
                    <p className=" font-bold">Weekday</p>

                    <p className="mt-1 text-4xl font-bold">
                      Rs. {weekdayPrice?.price.toLocaleString()}
                      <span className="ml-2 text-sm font-normal text-gray-400">
                        / hour
                      </span>
                    </p>
                  </div>

                  <div>
                    <p className="font-bold">Weekend</p>

                    <p className="mt-1 text-4xl font-bold">
                      Rs. {weekendPrice?.price.toLocaleString()}
                      <span className="ml-2 text-sm font-normal text-gray-400">
                        / hour
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4 text-gray-300">
                  {pricingContent.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-900 text-emerald-400">
                        ✓
                      </span>

                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  text="Book a court"
                  className={`${
                    isPopular
                      ? "mt-10 bg-emerald-500 text-black hover:bg-emerald-400"
                      : "mt-10 border border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingBox;
