import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      className="group flex items-center gap-3"
      aria-label="FutsalHub home"
    >
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-300 via-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-pitch-950"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.25" />
          <path
            d="M12 6.6l4.8 3.5-1.8 5.6H9l-1.8-5.6L12 6.6z"
            fill="currentColor"
            stroke="none"
          />
          <path d="M12 2.75v3.85M21.25 12l-4.45-.9M16.5 21.1l-1.5-5.4M7.5 21.1l1.5-5.4M2.75 12l4.45-.9" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-purple-300">
          Futsal<span className="text-emerald-400">Hub</span>
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-600">
          Play · Book · Win
        </span>
      </span>
    </Link>
  );
};

export default Logo;
