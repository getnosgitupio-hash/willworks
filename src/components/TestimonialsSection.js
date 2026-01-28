import React, { useState, useEffect, useRef } from 'react';

const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const sectionRef = useRef(null);
  const intervalRef = useRef(null);

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Head of Operations",
      company: "Apollo Pharmacy",
      rating: 5,
      result: "Reduced audit prep time from 3 weeks to 3 days",
      testimonial: "Stockount transformed our inventory management completely. What used to take weeks of manual work now happens in real-time. Our auditors were impressed with the accuracy and traceability."
    },
    {
      name: "Priya Sharma",
      role: "Inventory Manager",
      company: "MedPlus Chain",
      rating: 5,
      result: "Achieved 99.8% inventory accuracy across 50+ locations",
      testimonial: "The mobile scanning feature is a game-changer. Our staff can scan entire pharmacies in hours, not days. The compliance reports make FDA audits stress-free."
    },
    {
      name: "Vikram Singh",
      role: "Regional Operations Head",
      company: "Fortis Healthcare",
      rating: 5,
      result: "Eliminated expired inventory losses worth ₹2.5M annually",
      testimonial: "We were losing millions to expired inventory before Stockount. Now we have real-time visibility across all our hospitals. The ROI was evident within the first quarter."
    },
    {
      name: "Anita Desai",
      role: "Compliance Director",
      company: "Max Healthcare",
      rating: 5,
      result: "Passed DCGI inspection with zero findings",
      testimonial: "The audit trail and compliance features are outstanding. Our DCGI inspection went smoothly with zero findings. Stockount has become essential for our operations."
    },
    {
      name: "Sanjay Patel",
      role: "Warehouse Operations",
      company: "Reliance Retail",
      rating: 4,
      result: "Improved inventory turnover by 35%",
      testimonial: "Real-time visibility across our distribution centers has optimized our entire supply chain. We can now predict and prevent stockouts before they happen."
    },
    {
      name: "Meera Iyer",
      role: "Pharmacy Operations",
      company: "D-Mart Pharmacy",
      rating: 5,
      result: "Reduced inventory holding costs by 28%",
      testimonial: "Stockount's automated reordering and expiry tracking has transformed our pharmacy operations. We're more efficient and profitable than ever."
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isAutoScrolling) {
      intervalRef.current = setInterval(() => {
        setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
      }, 5000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoScrolling, testimonials.length]);

  const handleTestimonialChange = (index) => {
    setCurrentTestimonial(index);
    // Reset auto-scroll timer
    if (isAutoScrolling) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      intervalRef.current = setInterval(() => {
        setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
      }, 5000);
    }
  };

  const handleAutoScrollToggle = () => {
    setIsAutoScrolling(!isAutoScrolling);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i 
        key={i} 
        className={`fas fa-star ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      ></i>
    ));
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            What Operations Leaders Say
            <span className="text-blue-300 block">About Stockount</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Real results from real customers who transformed their inventory operations with Stockount
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          {/* Main testimonial display */}
          <div className={`bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="text-center mb-8">
              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-4">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>
              
              {/* Result highlight */}
              <div className="bg-blue-500 text-white rounded-full px-6 py-2 inline-block font-semibold mb-6">
                {testimonials[currentTestimonial].result}
              </div>
            </div>

            {/* Testimonial text */}
            <blockquote className="text-xl lg:text-2xl text-center mb-8 leading-relaxed">
              "{testimonials[currentTestimonial].testimonial}"
            </blockquote>

            {/* Author info */}
            <div className="text-center">
              <div className="font-bold text-lg">{testimonials[currentTestimonial].name}</div>
              <div className="text-blue-200">{testimonials[currentTestimonial].role}</div>
              <div className="text-blue-300 font-medium">{testimonials[currentTestimonial].company}</div>
            </div>
          </div>

          {/* Carousel indicators */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleTestimonialChange(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-blue-400 scale-125' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              ></button>
            ))}
          </div>

          {/* Auto-scroll toggle */}
          <div className="flex justify-center mt-6">
            <button
              onClick={handleAutoScrollToggle}
              className="flex items-center space-x-2 text-blue-200 hover:text-white transition-colors duration-300"
            >
              <i className={`fas ${isAutoScrolling ? 'fa-pause' : 'fa-play'} text-sm`}></i>
              <span className="text-sm">{isAutoScrolling ? 'Pause auto-scroll' : 'Resume auto-scroll'}</span>
            </button>
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={() => handleTestimonialChange(
                currentTestimonial === 0 ? testimonials.length - 1 : currentTestimonial - 1
              )}
              className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
              aria-label="Previous testimonial"
            >
              <i className="fas fa-chevron-left text-white"></i>
            </button>
            
            <button
              onClick={() => handleTestimonialChange(
                currentTestimonial === testimonials.length - 1 ? 0 : currentTestimonial + 1
              )}
              className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
              aria-label="Next testimonial"
            >
              <i className="fas fa-chevron-right text-white"></i>
            </button>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
          <div className={`text-center p-6 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '0.3s' }}>
            <div className="text-4xl font-bold text-blue-300 mb-2">400+</div>
            <div className="text-blue-100 font-medium">Happy Customers</div>
          </div>
          
          <div className={`text-center p-6 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '0.5s' }}>
            <div className="text-4xl font-bold text-green-300 mb-2">4.9/5</div>
            <div className="text-blue-100 font-medium">Average Rating</div>
          </div>
          
          <div className={`text-center p-6 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '0.7s' }}>
            <div className="text-4xl font-bold text-yellow-300 mb-2">98%</div>
            <div className="text-blue-100 font-medium">Renewal Rate</div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-blue-400/10 rounded-full filter blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-purple-400/10 rounded-full filter blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>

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
      `}</style>
    </section>
  );
};

export default TestimonialsSection;