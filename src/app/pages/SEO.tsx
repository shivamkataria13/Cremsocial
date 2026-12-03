import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Send, CheckCircle } from "lucide-react";

const PAGE_URL = "https://www.cremsocial.com/seo-services-brampton";
const GBP_PATH = "/google-maps-seo-brampton";
const ADS_PATH = "/ppc-ads-agency-brampton";

// `link` turns the first occurrence of its text into an internal link on the page;
// the FAQ schema keeps the plain answer.
type Faq = { question: string; answer: string; link?: { text: string; to: string } };

const faqs: Faq[] = [
  {
    question: "What is SEO and how does it help my business?",
    answer:
      "SEO (search engine optimization) is the work that helps your website show up when people search Google for what you sell. Better rankings bring more visitors who are already looking for you, and more of those visitors turn into calls, bookings and sales.",
  },
  {
    question: "What do your SEO services in Brampton include?",
    answer:
      "Our SEO services Brampton businesses use cover a technical audit and fixes, keyword research, on-page optimization, local SEO, content that ranks, link building and clear monthly reporting. We start with a free audit and only recommend the work your website actually needs.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "Google says SEO usually takes four months to a year to show its full effect. Some quick wins, such as fixing technical errors or improving page titles, can move faster, but SEO is a long-term investment that keeps paying off once rankings build.",
  },
  {
    question: "How much do SEO services cost?",
    answer:
      "It depends on your goals, your competition and the state of your website. We offer affordable SEO plans for Brampton small businesses and give you a clear quote after the free audit, with no long contracts or hidden fees.",
  },
  {
    question: "What is the difference between SEO and local SEO?",
    answer:
      "SEO helps your website rank in Google search results. Local SEO focuses on searches with a location, like \"near me\" or \"in Brampton\", and includes your Google Business Profile, local citations and reviews. Most local businesses need both working together.",
    link: { text: "Google Business Profile", to: GBP_PATH },
  },
  {
    question: "Can you guarantee a #1 ranking on Google?",
    answer:
      "No, and you should be careful of anyone who does. Google controls its rankings and no agency can promise a position. What we can promise is honest work on the things that move rankings, and reporting that shows you exactly what is changing.",
  },
  {
    question: "Do I need SEO if I already run Google Ads?",
    answer:
      "Ads stop bringing traffic the moment you stop paying. SEO builds traffic that keeps coming without paying per click. Many businesses use both: ads for quick leads while SEO builds, then SEO to lower the cost of each lead over time.",
  },
  {
    question: "How will I know if the SEO is working?",
    answer:
      "We track your rankings, website traffic, calls and form leads, and send you a plain-English report every month. You will always know what we did, what changed and what we are working on next.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "SEO Services Brampton",
    "serviceType": "Search engine optimization",
    "description":
      "SEO services Brampton businesses can measure: technical fixes, content, local SEO and clear reporting from Cremsocial. Get your free SEO audit today.",
    "provider": { "@type": "Organization", "name": "Cremsocial", "url": "https://www.cremsocial.com" },
    "url": PAGE_URL,
    "areaServed": { "@type": "City", "name": "Brampton" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  },
];

const linkClass = "text-indigo-600 underline underline-offset-2 hover:text-indigo-800";

// Renders `text` with the first occurrence of `link.text` as a router link.
function withLink(text: string, link?: { text: string; to: string }): ReactNode {
  const at = link ? text.indexOf(link.text) : -1;
  if (!link || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <Link to={link.to} className={linkClass}>
        {link.text}
      </Link>
      {text.slice(at + link.text.length)}
    </>
  );
}

const seoServices = [
  {
    title: "SEO Audit and Technical Fixes",
    body: "We start by finding what is holding your website back: slow pages, broken links, indexing problems, missing tags and mobile issues. Then we fix them, so Google can crawl, understand and rank your site properly.",
    accent: "from-indigo-500 to-violet-500",
  },
  {
    title: "Keyword Research and On-Page SEO",
    body: "We find the searches your Brampton customers actually type, then optimize your pages around them: titles, headings, content, internal links and meta descriptions that earn the click.",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Local SEO and Google Business Profile",
    body: "For \"near me\" and \"in Brampton\" searches, your website and your Google Business Profile have to work together. We align your listings, citations and location pages so you show up in both search results and the map pack.",
    accent: "from-fuchsia-500 to-pink-500",
    link: { text: "Google Business Profile", to: GBP_PATH },
  },
  {
    title: "Content That Ranks and Converts",
    body: "We write and improve service pages and blog posts that answer real customer questions, rank for the right keywords and guide readers toward calling or booking.",
    accent: "from-indigo-500 to-blue-500",
  },
  {
    title: "Link Building and Authority",
    body: "Google trusts websites that other trusted websites mention. We earn relevant local and industry links through directories, partnerships and content worth linking to. No spammy shortcuts that put your site at risk.",
    accent: "from-blue-500 to-indigo-500",
  },
  {
    title: "Tracking the Results",
    body: "We track rankings, organic traffic, calls and form leads, and report them every month in plain English. You see what SEO is producing for your business, not a pile of vanity metrics.",
    accent: "from-violet-500 to-indigo-500",
  },
];

const scrollToForm = () => {
  document.getElementById("seo-audit-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function SEOPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", business: "", website: "", goal: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-white/60 border border-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-gray-800 placeholder:text-gray-400 text-sm";

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: "easeOut" as const, delay }
  });

  return (
    <>
      <Meta
        title="SEO Services Brampton | Affordable SEO Agency | Cremsocial"
        description="SEO services Brampton businesses can measure: technical fixes, content, local SEO and clear reporting from Cremsocial. Get your free SEO audit today."
        canonical={PAGE_URL}
        schema={schema}
      />
      <div className="max-w-7xl mx-auto py-16 px-6">

        {/* 1. Hero */}
        <motion.div {...fade(0)} className="flex justify-center mb-6">
          <div
            className="px-4 py-2 rounded-full bg-indigo-100 border border-indigo-300 text-indigo-700 text-sm"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
          >
            SEO SERVICES
          </div>
        </motion.div>

        <motion.h1
          {...fade(0.05)}
          className="text-4xl md:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-tight mb-4 text-center"
          style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
            SEO Services Brampton
          </span>{" "}
          That Bring Real Traffic and Leads
        </motion.h1>

        <motion.p
          {...fade(0.1)}
          className="text-center text-lg mb-10"
          style={{ fontFamily: "Playfair Display, serif", fontStyle: "italic", color: "#6366f1" }}
        >
          More rankings, more traffic, more leads.
        </motion.p>

        {/* 2. Audit CTA banner */}
        <motion.div
          {...fade(0.12)}
          className="mb-10 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-8 md:p-10 text-center text-white"
        >
          <h2
            className="text-2xl md:text-3xl mb-3 tracking-tight"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
          >
            See Where Your Website Ranks
          </h2>
          <p className="text-white/85 mb-6 max-w-xl mx-auto">
            Find out where your website shows up on Google, what is stopping it from ranking higher, and what to fix first. Get a free SEO audit today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToForm}
            className="px-8 py-3 rounded-full bg-white text-indigo-700 shadow-lg cursor-pointer"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
          >
            Skip the BS, Get My Free SEO Audit
          </motion.button>
        </motion.div>

        {/* 3. Intro */}
        <motion.div
          {...fade(0.15)}
          className="mb-8 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-white/80 via-indigo-50/40 to-violet-50/40 backdrop-blur-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 flex-shrink-0 rounded-full bg-gradient-to-b from-indigo-500 to-violet-500" />
            <h2
              className="text-2xl md:text-3xl text-gray-900 tracking-tight"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              Get Found When{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Brampton Customers Search Google</span>
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every day, people in Brampton search Google for the exact services you offer. If your website is not on the first page, those customers go to a competitor without ever knowing you exist. Our SEO services Brampton businesses rely on fix that: we make your website faster, clearer and more relevant to Google, so it ranks for the searches that bring in paying customers.
          </p>
          <p className="text-gray-700 leading-relaxed">
            No fluff and no mystery. We tell you what is holding your website back, fix it, and show you the rankings, traffic and leads that come from it.
          </p>
        </motion.div>

        {/* 4. Why it matters */}
        <motion.div
          {...fade(0.18)}
          className="mb-8 rounded-3xl border border-violet-200/60 bg-gradient-to-br from-white/80 via-violet-50/40 to-fuchsia-50/40 backdrop-blur-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 flex-shrink-0 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
            <h2
              className="text-2xl md:text-3xl text-gray-900 tracking-tight"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              Why SEO Matters So Much{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">for a Brampton Business</span>
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Most people never scroll past the first page of Google. When someone searches for a plumber, a dentist or a restaurant in Brampton, the businesses at the top get the clicks, the calls and the customers. Everyone else is invisible, no matter how good their work is.
          </p>
          <p className="text-gray-700 leading-relaxed">
            SEO puts you in front of people at the exact moment they are ready to buy. Unlike ads, that traffic does not stop when you stop paying. That is why, as a Brampton marketing company, we treat SEO as one of the best long-term investments a local business can make: it builds an asset that keeps bringing in leads month after month.
          </p>
        </motion.div>

        {/* 5. CTA strip */}
        <motion.div
          {...fade(0.2)}
          className="mb-10 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/80 via-violet-50/60 to-white/80 backdrop-blur-sm p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3
              className="text-xl md:text-2xl text-gray-900 tracking-tight mb-1"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              Turn Searches Into Calls
            </h3>
            <p className="text-gray-600">
              Search engine optimization that brings more traffic to your website and more calls to your phone. Let us show you where to start.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToForm}
            className="flex-shrink-0 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 whitespace-nowrap cursor-pointer"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 500 }}
          >
            See What We Can Do for You
          </motion.button>
        </motion.div>

        {/* 6. Stats bar */}
        <motion.div
          {...fade(0.22)}
          className="mb-10 p-8 bg-gradient-to-r from-indigo-50 via-violet-50 to-fuchsia-50 rounded-2xl border border-indigo-200/50"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { stat: "Local", label: "Brampton-Based Team", color: "text-indigo-600" },
              { stat: "Free", label: "SEO Audit to Start", color: "text-violet-600" },
              { stat: "More", label: "Traffic, Calls, Leads", color: "text-fuchsia-600" },
            ].map((s, i) => (
              <div key={i}>
                <div className={`text-3xl md:text-4xl font-bold mb-2 ${s.color}`} style={{ fontFamily: "Oswald, sans-serif" }}>
                  {s.stat}
                </div>
                <p className="text-gray-700 font-semibold" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 7. Services grid */}
        <motion.div {...fade(0.24)} className="mb-10">
          <div className="text-center mb-8">
            <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl text-gray-900 tracking-tight"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              OUR{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
                SEO SERVICES IN BRAMPTON
              </span>
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              As a Brampton SEO agency, everything we do has one goal: putting your website in front of customers who are ready to buy.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {seoServices.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26 + i * 0.07 }}
                className="rounded-2xl border border-indigo-100/60 bg-white/70 backdrop-blur-sm p-6 hover:border-indigo-300/60 transition-colors"
              >
                <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${s.accent} mb-3`} />
                <h3
                  className="text-lg text-gray-900 mb-2"
                  style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
                >
                  {s.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">{withLink(s.body, s.link)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 8. What you can expect */}
        <motion.div
          {...fade(0.42)}
          className="mb-8 rounded-3xl border border-violet-200/60 bg-gradient-to-br from-white/80 via-violet-50/40 to-fuchsia-50/40 backdrop-blur-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 flex-shrink-0 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
            <h2
              className="text-2xl md:text-3xl text-gray-900 tracking-tight"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              What You Can{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">Expect</span>
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can expect a website that works harder for your business: faster pages, fewer technical errors, better rankings for the keywords your customers use, and more visitors who call, book or fill in a form. Every month you get a clear report showing your rankings, your traffic and the leads your website produced.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We are also honest about timing. Google says SEO usually takes four months to a year to show its full results, so we focus on quick technical wins first while the bigger gains build. Our affordable SEO Brampton plans are built for small businesses that want steady, lasting growth, not overnight promises.
          </p>
        </motion.div>

        {/* 9. CTA strip 2 */}
        <motion.div
          {...fade(0.44)}
          className="mb-10 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/80 via-violet-50/60 to-white/80 backdrop-blur-sm p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3
              className="text-xl md:text-2xl text-gray-900 tracking-tight mb-1"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              More Rankings, More Customers
            </h3>
            <p className="text-gray-600">
              Higher rankings bring more visitors, and more visitors bring more customers. Book a call and we will map out your SEO plan.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToForm}
            className="flex-shrink-0 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 whitespace-nowrap cursor-pointer"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 500 }}
          >
            Book a Free Consultation
          </motion.button>
        </motion.div>

        {/* 10. Why choose Cremsocial */}
        <motion.div
          {...fade(0.46)}
          className="mb-8 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-white/80 via-indigo-50/40 to-violet-50/40 backdrop-blur-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 flex-shrink-0 rounded-full bg-gradient-to-b from-indigo-500 to-violet-500" />
            <h2
              className="text-2xl md:text-3xl text-gray-900 tracking-tight"
              style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
            >
              Why Choose Cremsocial as Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Brampton SEO Agency</span>
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            We are a Brampton-based team, so we know the local market and the searches your customers make. We do the work properly, without shortcuts that could get your website penalized, and we explain everything in plain English. No long contracts, no jargon-filled reports, and no promises of a guaranteed #1 ranking.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Because we are a full-service marketing agency in Brampton, your SEO can work alongside{" "}
            <Link to={ADS_PATH} className={linkClass}>paid ads</Link>, social media and your Google Business Profile. One team, one plan, and every channel pointed at the same goal: more customers for your business.
          </p>
        </motion.div>

        {/* 11. Closing statement */}
        <motion.div
          {...fade(0.48)}
          className="mb-10 rounded-3xl border border-indigo-100/60 bg-white/70 backdrop-blur-sm p-8 md:p-10"
        >
          <p
            className="text-gray-700 leading-relaxed text-lg"
            style={{ fontFamily: "Playfair Display, serif", fontStyle: "italic" }}
          >
            Your website should be your best salesperson, working around the clock to bring in new customers. If it is not showing up on Google, it is not doing that job. With the right SEO, your website can climb the rankings, attract steady traffic and turn visitors into leads. Get your free SEO audit and see how much more your website could be doing for your business.
          </p>
        </motion.div>

        {/* 12. FAQ */}
        <motion.div
          {...fade(0.5)}
          className="mb-10 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-white/80 via-indigo-50/40 to-violet-50/40 backdrop-blur-sm p-8 md:p-10"
        >
          <h2
            className="text-2xl md:text-3xl text-gray-900 mb-2 tracking-tight"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
          >
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
              Questions
            </span>
          </h2>
          <p className="text-gray-600 mb-8 text-sm">
            Straight answers to the questions we hear most often about SEO.
          </p>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${openFaq === i ? "border-indigo-300/70 shadow-md shadow-indigo-100/50" : "border-gray-200/70"} bg-white/80`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <span
                    className={`text-base leading-snug transition-colors duration-200 ${openFaq === i ? "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600" : "text-gray-900"}`}
                    style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-indigo-500 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-5 text-gray-700 leading-relaxed border-t border-gray-100 pt-3 text-sm">
                        {withLink(faq.answer, faq.link)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 13. Free audit form */}
        <motion.div
          {...fade(0.52)}
          id="seo-audit-form"
          className="mb-10 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-white/80 via-indigo-50/40 to-violet-50/40 backdrop-blur-sm p-8 md:p-12 scroll-mt-24"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 flex items-center justify-center mx-auto mb-5"
              >
                <CheckCircle className="w-8 h-8 text-white" />
              </motion.div>
              <h3
                className="text-2xl text-gray-900 mb-3"
                style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
              >
                SEO Audit Request Received
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                A real person will review your website and get back to you with an honest SEO audit — no pressure, no pitch.
              </p>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
                <h2
                  className="text-2xl md:text-3xl text-gray-900 tracking-tight mb-3"
                  style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
                >
                  Get Your Free{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
                    SEO Audit
                  </span>
                </h2>
                <p className="text-gray-600 text-sm">
                  Tell us about your business and we will show you what is holding your website back on Google and what to fix first.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    name="business"
                    type="text"
                    placeholder="Business Name"
                    value={form.business}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    name="website"
                    type="url"
                    required
                    placeholder="Website URL (https://...)"
                    value={form.website}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <select
                  name="goal"
                  value={form.goal}
                  onChange={handleChange}
                  className={inputClass}
                  style={{ color: form.goal ? "#1f2937" : "#9ca3af" }}
                >
                  <option value="" disabled>What best describes your website right now?</option>
                  <option value="not-ranking">Not showing up on Google</option>
                  <option value="low-traffic">Ranking, but getting very little traffic</option>
                  <option value="no-leads">Getting traffic, but few calls or leads</option>
                  <option value="new-site">New website that needs SEO from the start</option>
                  <option value="dropped">Rankings dropped recently</option>
                  <option value="unsure">Not sure — I just want an honest review</option>
                </select>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us about your business, the services you want to rank for, and what you want more of — calls, bookings, sales..."
                  value={form.message}
                  onChange={handleChange}
                  className={inputClass}
                  style={{ resize: "none" }}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -12px rgba(99, 102, 241, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/30 cursor-pointer"
                  style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
                >
                  SEND MY SEO AUDIT REQUEST
                  <Send className="w-4 h-4" />
                </motion.button>
                <p className="text-center text-gray-500 text-xs">
                  No spam. No pressure. A real person reviews every submission and gets back to you fast.
                </p>
              </form>
            </>
          )}
        </motion.div>

        {/* 14. Final CTA */}
        <motion.div
          {...fade(0.54)}
          className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-8 md:p-12 text-center text-white"
        >
          <h2
            className="text-3xl md:text-4xl tracking-tight mb-3"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}
          >
            Turn Your Website Into Leads
          </h2>
          <p className="text-white/85 mb-8 max-w-xl mx-auto text-lg">
            Join the Brampton businesses getting found on Google with Cremsocial's SEO services. Let us make your website work harder.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToForm}
            className="px-10 py-4 rounded-full bg-white text-indigo-700 shadow-lg text-lg cursor-pointer"
            style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600 }}
          >
            Get Started Today
          </motion.button>
        </motion.div>

      </div>
    </>
  );
}
