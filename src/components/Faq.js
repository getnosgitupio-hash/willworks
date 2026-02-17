import React, { useState } from "react";

const faqs = [
  {
    question: "How is Stockount different from spreadsheets?",
    answer:
      "Stockount delivers real-time batch traceability, photo-timestamped proof, perpetual cycle counting, automated expiry alerts, and multi-location sync via mobile app. No manual entry, no 6-week audit prep, your team gains audit confidence through normal workflow.",
  },
  {
    question: "What audit topics do you cover?",
    answer:
      "Batch traceability, expiry management, recalls, multi-location sync, variance resolution, FDA DSCSA/DCGI compliance, GMP standards, warehouse/retail accuracy, cold chain, serialized tracking, destruction logs, plus custom workflows.",
  },
  {
    question: "How quickly can we start?",
    answer:
      "Launch immediately: pre-built templates, mobile app access via SCIM/SSO in minutes, real-time visibility Day 1.",
  },
  {
    question: "Does it integrate with POS/ERP/pharmacy systems?",
    answer:
      "Yes, seamless REST APIs, CSV imports, barcode sync. Automatic real-time inventory sync, no double entry.",
  },
  {
    question: "Is the data secure and compliant?",
    answer:
      "Yes, GDPR, CCPA, ISO 27001, Enterprise encryption, role-based access, and full audit trails.",
  },

  // ✅ NEWLY ADDED (as requested)
  {
    question: "What is Audit Resolution?",
    answer:
      "One of the key feature of Stockount.",
  },
  {
    question: "What do we offer for the Enterprise Model?",
    answer:
      "Unlimited locations and users, a dedicated implementation manager, priority API integrations with your ERP/WMS, custom compliance workflows, and 24/7 priority support with guaranteed response times.",
  },
  {
    question: "What kind of support does Stockount provide?",
    answer:
      "Hands-on implementation from Day 1 including team training and workflow setup. Ongoing support via email, chat, and phone. Enterprise clients receive dedicated account management and priority response.",
  },
];


const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      className="relative py-16 lg:py-24 overflow-hidden
      bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[380px] h-[380px] bg-fuchsia-700/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center mb-14">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/5 border border-white/10
              rounded-xl shadow-lg overflow-hidden"
            >
              {/* Question */}
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>
                <span className="text-2xl text-purple-300">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              {/* Answer */}
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeIndex === index
                    ? "max-h-96 opacity-100 px-6 pb-5"
                    : "max-h-0 opacity-0 px-6 pb-0 pointer-events-none"
                }`}
              >
                <p className="text-purple-100 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
