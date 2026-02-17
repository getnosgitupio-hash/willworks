import React, { useState, useEffect, useRef } from 'react';

const AnimatedBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [dashboardFloat, setDashboardFloat] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Floating animation for dashboard
    const interval = setInterval(() => {
      setDashboardFloat(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const floatingY = Math.sin(dashboardFloat * 0.02) * 10;

  return (
    <section id="first-section" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-blue-100 to-white">
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left side - Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Headline with animation */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="block animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                  Silent Stock Loss
                </span>
                <span className="block text-blue-600 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                  Ends Here
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.6s'}}>
                Real-time inventory visibility for Operations Leaders who can't afford audit failures or compliance risks.
              </p>
            </div>

            {/* CTAs with animations */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
              <button  
              className="group relative px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
                <span className="relative z-10">Book Your Free 30-Min Audit Assessment</span>
                <div className="absolute inset-0 bg-blue-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
              
              <button className="group px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transform hover:scale-105 transition-all duration-300">
                See Stockount Live – Book a Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8 animate-fade-in-up" style={{animationDelay: '1s'}}>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">400+</div>
                <div className="text-sm text-gray-600">Operations Leaders</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">99.5%</div>
                <div className="text-sm text-gray-600">Audit Accuracy</div>
              </div>
            </div>
          </div>

          {/* Right side - Animated Dashboard */}
          <div className="relative flex justify-center items-center">
            <div 
              className="relative w-full max-w-lg animate-fade-in-up" 
              style={{
                animationDelay: '0.3s',
                transform: `translateY(${floatingY}px)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              {/* Dashboard mockup */}
              <div className="bg-white rounded-2xl shadow-2xl p-6 space-y-6 border border-gray-100">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <i className="fas fa-chart-line text-white"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Stockount Dashboard</h3>
                      <p className="text-sm text-gray-500">Real-time Inventory</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="text-sm text-gray-600">Live</div>
                  </div>
                </div>

                {/* Metrics Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <div className="text-2xl font-bold text-blue-600">1,247</div>
                    <div className="text-sm text-gray-600">Items Tracked</div>
                    <div className="text-xs text-green-600 mt-1">↑ 12% this week</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                    <div className="text-2xl font-bold text-green-600">99.8%</div>
                    <div className="text-sm text-gray-600">Accuracy Rate</div>
                    <div className="text-xs text-green-600 mt-1">↑ 0.3% today</div>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Audit Progress</h4>
                    <span className="text-sm text-gray-500">This Month</span>
                  </div>
                  <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg flex items-end justify-center p-4">
                    <div className="flex items-end space-x-2 h-full">
                      {[40, 65, 45, 80, 70, 85, 90].map((height, index) => (
                        <div 
                          key={index}
                          className="bg-blue-600 rounded-t w-6 transition-all duration-1000 ease-out"
                          style={{
                            height: isVisible ? `${height}%` : '0%',
                            animationDelay: `${index * 0.2}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Status Indicators */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">All Systems Operational</span>
                  </div>
                  <div className="text-sm text-gray-500">Updated 2 min ago</div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-100 rounded-full opacity-50 animate-bounce" style={{animationDelay: '1s'}}></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-100 rounded-full opacity-50 animate-bounce" style={{animationDelay: '1.5s'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default AnimatedBanner;