import GridBox from "../components/GridBox";
import Hero from "../components/Hero";
import { features } from "../data";
import { Link } from "react-router-dom";
import { steps } from "../data";
import { timeSlotsDemo } from "../data";

const Home = () => {
  return (
    <div>
      <Hero />
      <section className=" bg-neutral-800 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
              Why FutsalHub
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Everything you need for a perfect game
            </h2>
            <p className="mt-4 text-slate-400">
              From finding the right court to locking in your slot, we have
              removed every bit of friction from booking futsal.
            </p>
          </div>

          {/* grid boxes */}
          <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <GridBox key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>
      {/* How it works */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
                How it works
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                From search to kick-off in three easy steps
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-slate-400">
                No phone calls, no back-and-forth messages. Just book court,
                choose a time, and get playing.
              </p>

              <div className="mt-10 space-y-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex items-start gap-5 rounded-2xl border border-white/5 bg-pitch-900/60 p-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-sm font-extrabold text-pitch-950">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 to-teal-500/5 blur-xl" />
              <div className="rounded-[1.75rem] border border-white/10 bg-pitch-800 p-7 shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400">
                      Today&apos;s hot slots
                    </p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Futsal Hub
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">
                    Open
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {timeSlotsDemo.map((slot) => (
                    <div
                      key={slot.time}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-pitch-900/80 px-4 py-3"
                    >
                      <span className="text-sm font-semibold text-white">
                        {slot.time}
                      </span>
                      <span
                        className={[
                          "text-xs font-semibold",
                          slot.free ? "text-emerald-300" : "text-slate-500",
                        ].join(" ")}
                      >
                        {slot.status}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/login"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-pitch-950 transition hover:bg-emerald-300"
                >
                  Book court
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="rounded-3xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 via-pitch-800 to-pitch-800  px-6 py-14 text-center sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
              Ready to hit the pitch?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Book your futsal slot easily and get ready for your next match.
              Your game is just one click away.
            </p>

            <Link
              to="/login"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-8 py-4 font-bold text-black transition hover:bg-emerald-300"
            >
              Book Now
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
