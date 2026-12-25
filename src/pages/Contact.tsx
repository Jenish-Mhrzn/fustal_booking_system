import Button from "../components/Button";
import Footer from "../components/Footer";
import GridBox from "../components/GridBox";
import PageHeader from "../components/PageHeader";
import { contactCards } from "../data";

const Contact = () => {
  return (
    <div>
      <PageHeader
        title="Contact"
        text="Let's talk futsal"
        description="Questions about booking or related to futsal. Drop us a message and our team will get back to you."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {contactCards.map((card) => (
              <GridBox key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* contact form */}
      <section className="mb-10 lg:mb-30">
        <div className="mx-auto mt-8 w-full max-w-3xl rounded-3xl border border-white/5 bg-pitch-800/60 p-6 sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            Send a message
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Fill in the form below and we&apos;ll be in touch shortly.
          </p>
          <form className="mt-8 space-y-5 ">
            <div className="grid gap-5 sm:grid-cols-2 ">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-pitch-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full rounded-xl border border-white/10 bg-pitch-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                placeholder="How can we help?"
                className="w-full rounded-xl border border-white/10 bg-pitch-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                placeholder="Tell us a little more..."
                className="w-full resize-none rounded-xl border border-white/10 bg-pitch-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
              />
            </div>

            <Button text="Send message" variant="secondary" />
          </form>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default Contact;
