import React from "react";
import Red from "../Images/products-page-1.png";

const FreeAuditAssessmentSection = () => {
  return (
    <section
      className="relative py-10 lg:py-28 overflow-hidden
      bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[380px] h-[380px] bg-fuchsia-700/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">

        {/* ===== COMMON HEADER SECTION ===== */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-[40px] lg:text-5xl font-bold text-white leading-tight mb-6">
            Claim Your FREE{" "}
            <span className="text-purple-300 font-semibold">30-Minute</span> Audit{" "}
            <br className="hidden sm:block" />
            Readiness Assessment
          </h2>

          <p className="text-lg text-purple-100 leading-relaxed">
            For a limited time, book a completely free 30-minute assessment with
            one of our senior operations consultants who actually understands
            pharmaceutical and multi-location inventory challenges.
          </p>
        </div>

        {/* ===== CONTENT GRID ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start max-w-7xl mx-auto">

          {/* LEFT CONTENT */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              You&apos;ll discover:
            </h3>

            <ul className="space-y-5 text-purple-100 leading-relaxed">
              <li>
                ✓ The <strong>5-module sequence</strong> that other operations leaders
                use to transform audit prep from <strong>6 weeks to 2 days</strong>,
                and why spreadsheets miss real-time automation.
              </li>

              <li>
                ✓ Why your team&apos;s variance rate is still <strong>2–3%</strong>
                (it&apos;s not carelessness—it&apos;s how the process is structured)
                and how to fix it.
              </li>

              <li>
                ✓ The <strong>mobile-first scanning strategy</strong> that counts
                <strong> 2.5× more SKUs</strong> with the same manpower—no extra
                headcount needed.
              </li>

              <li>
                ✓ How to design <strong>multi-location sync</strong> so every branch
                operates independently yet maintains perfect compliance—the key
                most competitors miss.
              </li>

              <li>
                ✓ Why audit season burns out operations teams, and the
                <strong> one automation</strong> that eliminates up to
                <strong> 70%</strong> of manual work.
              </li>
            </ul>

            <p className="mt-8 text-white font-medium">
              No sales pitch. No pressure. Just real guidance from someone who has
              helped <strong>400+ companies</strong> build audit-confident operations.
            </p>

            <div className="hidden lg:flex justify-center mt-10">
              <div
                className="pointer-events-none"
                style={{
                  backgroundImage: `url(${Red})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "contain",
                  height: "500px",
                  width: "500px",
                }}
              />
            </div>
          </div>

          {/* RIGHT FORM CARD */}
          <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
            <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">
              ASSESSMENT FORM:
            </h4>

            <form className="space-y-5">
              {[
                "Name",
                "Email",
                "Phone",
                "Company",
                "Number of Locations",
                "Current Audit Prep Time (weeks)",
              ].map((label) => (
                <div key={label}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {label}:
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Biggest Audit / Operations Challenge Right Now:
                </label>
                <textarea
                  rows="4"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition text-sm lg:text-base"
              >
                Book Your Free 30-min Audit Readiness Assessment
              </button>

              <p className="text-center text-sm text-gray-600 mt-4">
                First-come, first-served. No sales pitch—just expert guidance on
                building your audit confidence.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FreeAuditAssessmentSection;
