import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { milestones, values } from "../data";
import GridBox from "../components/GridBox";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div>
      <PageHeader
        title="about futsalhub"
        text="We make futsal easier to play"
        description="FutsalHub started with a simple frustration: booking a court shouldn't take a dozen phone calls. So we built the platform we wished existed."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* left side */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
                Our story
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Built by players, for players
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                <p>
                  We are a small team of futsal fanatics who got tired of
                  calling around to find an open court on a Friday night. We
                  knew there had to be a better way.
                </p>
                <p>
                  FutsalHub connects players with verified venues, shows real
                  live availability, and confirms bookings instantly. Courts
                  fill their empty hours, and players spend less time organising
                  and more time playing.
                </p>
                <p>
                  Today we work with futsal arenas across the country to make
                  the game accessible to everyone — from weekend kickabouts to
                  competitive leagues.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                Get in touch
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* right side */}
            <div className="grid grid-cols-2 gap-4">
              {milestones.map((milestone) => (
                <GridBox key={milestone.title} {...milestone} />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                What we stand for
              </h2>
              <p className="mt-4 text-slate-400">
                Three principles guide everything we do at FutsalHub.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {values.map((value) => (
                <GridBox key={value.title} {...value} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default About;
