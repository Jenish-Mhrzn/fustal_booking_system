import { Link } from "react-router-dom";
import heroImage from "../assets/futsal-court.svg";
import Button from "./Button";

const stats = [
  { value: "06:00 - 22:00", label: "Daily court hours" },
  { value: "1 Court", label: "Pro cushioned turf" },
  { value: "1000 Rs", label: "Starting slot rate" },
];

const Hero = () => {
  return (
    <section className="bg-[#1a1a1a]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24  lg:gap-16  lg:pb-28 lg:pt-20">
        {/* Content */}
        <div>
          <p className="mb-4 text-sm font-semibold text-emerald-400">
            #1FIFA-Grade Indoor Court Open Daily 06:00 - 22:00
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-6xl">
            Book your next{" "}
            <span className="text-emerald-400">futsal match</span> in seconds.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            Reserve climate-controlled indoor pitches by the hour, track your
            upcoming fixtures,and get instant confirmation from our matchday
            staff.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/login">
              <Button text="Book a court →" variant="secondary" />
            </Link>
            <Link to="/pricing">
              <Button text="View Pricing →" variant="primary" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div>
          <img
            src={heroImage}
            alt="Indoor futsal court"
            className="h-[35rem] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
