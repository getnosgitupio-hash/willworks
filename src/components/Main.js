import React, { useState } from "react";
import Red from "../Images/products-page-1.png";

const FreeAuditAssessmentSection = () => {
  // === FORM STATE ===
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    locations: "",
    auditPrepTime: "",
    inventories: "",
    skus: "",
    auditsPerPeriod: "",
    auditors: "",
    spreadsheets: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Send form data to PHP for validation and processing
      const response = await fetch("https://getnos.io/Will/index.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(formData),
      });

      const result = await response.json();

      if (result.status === "success") {
        setSubmitMessage("Form submitted successfully! Redirecting...");

        // Clear form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          locations: "",
          auditPrepTime: "",
          inventories: "",
          skus: "",
          auditsPerPeriod: "",
          auditors: "",
          spreadsheets: "",
        });

        // Redirect if URL provided
        if (result.redirect) {
          setTimeout(() => {
            window.location.href = result.redirect;
          }, 1500);
        } else {
          setSubmitMessage("Form submitted successfully!");
        }
      } else {
        setSubmitMessage(
          result.message || "Failed to submit form. Please try again."
        );
      }
    } catch (error) {
      console.error(error);
      setSubmitMessage(
        "Error submitting form. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="audit"
      className="relative py-10 lg:py-18 overflow-hidden
      bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[380px] h-[380px] bg-fuchsia-700/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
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

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-stretch max-w-7xl mx-auto">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <h3 className="text-xl font-semibold text-white mb-6">
                You&apos;ll discover:
              </h3>

              <ul className="space-y-5 text-purple-100 leading-relaxed">
                <li>
                  ✓ The <strong>5-module sequence</strong> that other operations leaders
                  use to transform audit prep from <strong>6 weeks to 2 days</strong>.
                </li>
                <li>
                  ✓ Why your team&apos;s variance rate is still <strong>4–7%</strong> and
                  how to fix it.
                </li>
                <li>
                  ✓ The <strong>mobile-first scanning strategy</strong> that counts
                  <strong> 2.5× more SKUs</strong>.
                </li>
                <li>
                  ✓ How to design <strong>multi-location sync</strong> for compliance.
                </li>
                <li>
                  ✓ The automation that eliminates up to <strong>70%</strong> of manual work.
                </li>
              </ul>

              <p className="mt-8 text-white font-medium">
                No sales pitch. No pressure. Just real guidance from someone who has
                helped <strong>400+ companies</strong> build audit-confident operations.
              </p>
            </div>

            {/* IMAGE */}
            <div className="hidden lg:flex justify-center mt-10">
              <div
                className="w-full max-w-[420px] aspect-square bg-center bg-no-repeat bg-contain"
                style={{ backgroundImage: `url(${Red})` }}
              />
            </div>
          </div>

          {/* RIGHT FORM CARD */}
          <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 sm:p-10 h-full flex flex-col">
            <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">
              ASSESSMENT FORM:
            </h4>

            {submitMessage && (
              <div
                className={`mb-4 p-3 rounded-lg text-center font-medium ${
                  submitMessage.includes("success") ||
                  submitMessage.includes("Redirecting")
                    ? "bg-green-100 text-green-800 border border-green-200"
                    : "bg-red-100 text-red-800 border border-red-200"
                }`}
              >
                {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "Name", name: "name", type: "text" },
                  { label: "Email", name: "email", type: "email" },
                  { label: "Phone", name: "phone", type: "tel" },
                  { label: "Company", name: "company", type: "text" },
                  { label: "Number of Locations", name: "locations", type: "text" },
                  { label: "Current Audit Prep Time (weeks)", name: "auditPrepTime", type: "text" },
                  { label: "Number of Inventories / Locations?", name: "inventories", type: "text" },
                  { label: "Number of SKU's?", name: "skus", type: "text" },
                  { label: "How many audits per month/year?", name: "auditsPerPeriod", type: "text" },
                  { label: "How many auditors?", name: "auditors", type: "text" },
                ].map((field) => (
                  <div key={field.name} className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-700 mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                ))}

                {/* SELECT FIELD */}
                <div className="flex flex-col md:col-span-2">
                  <label className="text-sm font-semibold text-gray-700 mb-2">
                    Are you using spreadsheets for audits or any other tools?
                  </label>
                  <select
                    name="spreadsheets"
                    value={formData.spreadsheets}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  >
                    <option value="">Select an option</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition text-sm lg:text-base mt-6 disabled:bg-purple-400 disabled:cursor-not-allowed"
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Book Your Free 30-min Audit Readiness Assessment"}
              </button>

              <p className="text-center text-sm text-gray-600 mt-4">
                First-come, first-served. No sales pitch—just expert guidance.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeAuditAssessmentSection;
