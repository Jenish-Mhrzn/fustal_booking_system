type GridBoxProps = {
  icon?: React.ReactNode;
  title: string;
  text: string;
  logo?: string;
};

const GridBox = ({ icon, title, text, logo }: GridBoxProps) => {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#0c1714] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-[#0e1c17]">
      {icon && (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-400">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
          >
            {icon}
          </svg>
        </div>
      )}
      {logo && (
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-400">
          {logo}
        </div>
      )}
      <h2 className="mb-3 text-lg font-bold text-white">{title}</h2>

      <p className="text-base leading-7 text-slate-400">{text}</p>
    </div>
  );
};

export default GridBox;
