type pageHeaderProps = {
  title: string;
  text: string;
  description: string;
};

const PageHeader = ({ title, text, description }: pageHeaderProps) => {
  return (
    <section className="border-b border-white/5">
      <div className="max-w-4xl mx-auto px-5 py-16 text-center lg:px-8 lg:py-20 ">
        <span className="inline-flex gap-2 items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-emerald-300">
          {title}
        </span>
        <h1 className="mt-4 font-extrabold text-4xl tracking-tight text-white lg:text-5xl">
          {text}
        </h1>
        <p className="mx-auto max-w-2xl mt-5 text-base text-slate-400 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
};

export default PageHeader;
