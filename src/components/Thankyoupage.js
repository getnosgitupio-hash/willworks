import React from "react";

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] flex items-center justify-center p-5">

      {/* Meta Pixel Code */}
      <script dangerouslySetInnerHTML={{
        __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2121133831967217');
          fbq('track', 'PageView');
          fbq('track', 'Lead');
        `
      }} />
      
      {/* Meta Pixel NoScript */}
      <noscript>
        <img height="1" width="1" style={{display: "none"}}
          src="https://www.facebook.com/tr?id=2121133831967217&ev=PageView&noscript=1"
          alt="fb pixel"
        />
      </noscript>

      <div className="bg-white max-w-xl w-full p-11 rounded-2xl text-center shadow-[0_25px_60px_rgba(0,0,0,0.2)] animate-fadeUp">

        <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-4xl">
          ✔
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-[#111] mb-4">
          Thank You! Your Audit Assessment Request Is In
        </h1>

        <p className="text-gray-600 text-base md:text-lg mb-3">
          Thanks for booking your{" "}
          <span className="text-green-800 font-semibold">
            free 30-minute Audit Readiness Assessment
          </span>{" "}
          with Stockount.
        </p>

        <p className="text-gray-600 text-base md:text-lg mb-3">
          A senior operations consultant will review your details and contact you shortly to confirm your slot and share the meeting link.
        </p>

        <p className="mt-4 text-gray-600 text-base md:text-lg">
          We look forward to helping you cut audit prep time and build real-time inventory visibility.
        </p>

      </div>

      {/* Tailwind Animation */}
      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeUp {
            animation: fadeUp 0.6s ease forwards;
          }
        `}
      </style>

    </div>
  );
};

export default ThankYou;