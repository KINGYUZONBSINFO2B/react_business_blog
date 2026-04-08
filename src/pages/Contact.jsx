import { Mail, MapPin, Phone, Send } from "lucide-react";

const contactItems = [
  {
    title: "Email",
    value: ["hello@businessblog.com", "support@businessblog.com"],
    icon: Mail,
    iconWrapper: "bg-blue-100 text-[#3867ff]",
  },
  {
    title: "Phone",
    value: ["+1 (555) 123-4567", "Mon-Fri 9am-6pm EST"],
    icon: Phone,
    iconWrapper: "bg-green-100 text-[#22c55e]",
  },
  {
    title: "Office",
    value: ["123 Business Ave", "New York, NY 10001"],
    icon: MapPin,
    iconWrapper: "bg-violet-100 text-[#a855f7]",
  },
];

const Contact = () => {
  return (
    <section className="bg-[#f7f7f8] pb-16 pt-0 md:pb-20">
      <div className="bg-linear-to-r from-[#3468ff] to-[#4b2ed0] px-6 pb-16 pt-10 text-center text-white md:px-8 md:pb-20 md:pt-12">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5">
            <Mail className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-[2.2rem]">
            Get in Touch
          </h1>
          <p className="mt-3 text-sm text-blue-100 md:text-[15px]">
            Have a question or want to collaborate? We&apos;d love to hear from
            you.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-5 md:mt-10 md:px-8 lg:px-10">
        <div className="grid gap-6 md:grid-cols-[280px_minmax(0,1fr)] md:gap-8">
          <aside className="self-start rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.08)]">
            <h2 className="text-[15px] font-semibold text-slate-800">
              Contact Information
            </h2>
            <div className="mt-5 space-y-5">
              {contactItems.map(({ title, value, icon: Icon, iconWrapper }) => (
                <div key={title} className="flex items-start gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${iconWrapper}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-slate-800">
                      {title}
                    </h3>
                    {value.map((line) => (
                      <p
                        key={line}
                        className="mt-1 text-[12px] leading-5 text-slate-500"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.08)] md:p-8">
            <h2 className="text-[28px] font-bold tracking-[-0.03em] text-slate-800">
              Send us a Message
            </h2>

            <form className="mt-6 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-[12px] font-medium text-slate-600">
                  Your Name *
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-[#f8f9fb] px-4 text-[14px] text-slate-700 outline-none transition focus:border-[#3867ff] focus:bg-white"
                  />
                </label>
                <label className="block text-[12px] font-medium text-slate-600">
                  Email Address *
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-[#f8f9fb] px-4 text-[14px] text-slate-700 outline-none transition focus:border-[#3867ff] focus:bg-white"
                  />
                </label>
              </div>

              <label className="block text-[12px] font-medium text-slate-600">
                Subject *
                <select className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-[#f8f9fb] px-4 text-[14px] text-slate-500 outline-none transition focus:border-[#3867ff] focus:bg-white">
                  <option>Select a topic...</option>
                  <option>General inquiry</option>
                  <option>Partnership</option>
                  <option>Press request</option>
                </select>
              </label>

              <label className="block text-[12px] font-medium text-slate-600">
                Message *
                <textarea
                  rows="7"
                  placeholder="Tell us how we can help you..."
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-[#f8f9fb] px-4 py-3 text-[14px] text-slate-700 outline-none transition focus:border-[#3867ff] focus:bg-white"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3867ff] px-6 py-3 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(56,103,255,0.25)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-[#d9e6ff] px-6 py-16 shadow-[0_12px_30px_rgba(15,23,42,0.04)] md:px-10 md:py-20">
          <div className="flex flex-col items-center justify-center text-center text-slate-500">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3867ff] shadow-sm">
              <MapPin className="h-5 w-5" />
            </div>
            <p className="mt-4 text-[13px] font-medium text-slate-700">
              123 Business Ave, New York, NY
            </p>
            <p className="mt-1 text-[12px] text-slate-500">
              Interactive map would be here
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
