import React from "react";

const Footer = () => {
  return (
    <footer
      className="
        relative overflow-hidden
        bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]
        text-white
      "
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[380px] h-[380px] bg-fuchsia-700/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mb-20">
        {/* CTA Section */}
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">
            Ready to Transform Your Audit Operations? Start Your Free Assessment
          </h2>
          <p className="text-lg sm:text-xl text-white/80">
            400+ teams report 60% faster audits. Your audit transformation starts now.
          </p>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/60">
          &copy; {new Date().getFullYear()} Stockount. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
