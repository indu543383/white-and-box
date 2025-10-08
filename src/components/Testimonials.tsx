import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alex Thompson",
      role: "Software Developer",
      company: "TechCorp",
      image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      text: "EduLearn transformed my career. The web development course was comprehensive and practical. I landed my dream job just 3 months after completion!"
    },
    {
      id: 2,
      name: "Maria Garcia",
      role: "UX Designer",
      company: "Design Studio",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      text: "The UI/UX design course exceeded my expectations. The instructors were amazing, and the hands-on projects helped me build a strong portfolio."
    },
    {
      id: 3,
      name: "David Kim",
      role: "Data Scientist",
      company: "Analytics Inc",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      text: "The data science program gave me the skills I needed to transition from marketing to data science. The community support was incredible."
    },
    {
      id: 4,
      name: "Sarah Johnson",
      role: "Marketing Manager",
      company: "Growth Co",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      text: "I learned practical marketing strategies that I immediately applied to my work. Our campaign performance improved by 200% after implementing what I learned."
    },
    {
      id: 5,
      name: "Michael Chen",
      role: "Mobile Developer",
      company: "App Innovations",
      image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      text: "The mobile development course was exactly what I needed. Clear explanations, practical projects, and excellent support throughout my learning journey."
    },
    {
      id: 6,
      name: "Emily Rodriguez",
      role: "Business Analyst",
      company: "Consulting Group",
      image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      text: "EduLearn's business courses helped me develop analytical thinking and strategic planning skills that significantly boosted my career prospects."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          What Our Students Say
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Don't just take our word for it. Here's what our students have to say about 
          their learning experience with EduLearn.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 relative">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6">
              <Quote className="w-8 h-8 text-blue-200" />
            </div>
            
            {/* Rating */}
            <div className="flex items-center mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            
            {/* Testimonial Text */}
            <p className="text-gray-700 leading-relaxed mb-6 italic">
              "{testimonial.text}"
            </p>
            
            {/* Student Info */}
            <div className="flex items-center space-x-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">
                  {testimonial.role} at {testimonial.company}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Success Stats */}
      <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
        <div className="text-center mb-12">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
            Our Success Stories
          </h3>
          <p className="text-lg text-gray-600">
            Real results from real students who transformed their careers
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">92%</div>
            <div className="text-lg font-medium text-gray-900 mb-2">Career Advancement</div>
            <div className="text-sm text-gray-600">Students reported career advancement within 6 months</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">85%</div>
            <div className="text-lg font-medium text-gray-900 mb-2">Salary Increase</div>
            <div className="text-sm text-gray-600">Average salary increase after course completion</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-orange-600 mb-2">98%</div>
            <div className="text-lg font-medium text-gray-900 mb-2">Satisfaction Rate</div>
            <div className="text-sm text-gray-600">Students who would recommend our courses</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;