import React from 'react';
import { Award, Target, Users as Users2, Globe } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in education and continuously strive for improvement."
    },
    {
      icon: Users2,
      title: "Community",
      description: "Building a supportive learning community where students and educators connect."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Leveraging cutting-edge technology to create immersive learning experiences."
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Making quality education accessible to learners worldwide, regardless of location."
    }
  ];

  const teamMembers = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Academic Officer",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "15+ years in educational technology and curriculum development"
    },
    {
      name: "Michael Chen",
      role: "Head of Engineering",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Former tech lead at major edtech companies, passionate about scalable learning platforms"
    },
    {
      name: "Emily Rodriguez",
      role: "Director of Student Experience",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Specialist in learner engagement and educational psychology"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          About EduLearn
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're on a mission to democratize education and empower learners worldwide 
          with the skills they need to succeed in the digital age.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">
            To provide accessible, high-quality education that empowers individuals to achieve 
            their personal and professional goals. We believe that everyone deserves the opportunity 
            to learn, grow, and transform their lives through education.
          </p>
        </div>
        
        <div className="bg-blue-600 p-8 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="leading-relaxed">
            To become the world's leading platform for lifelong learning, where curiosity meets 
            opportunity, and where learners from all backgrounds can access world-class education 
            to unlock their full potential.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-20">
        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
          Our Core Values
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                <value.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-20">
        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
          Meet Our Team
        </h3>
        
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 lg:p-12 text-white">
        <div className="text-center mb-8">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">Our Impact</h3>
          <p className="text-lg opacity-90">
            Numbers that reflect our commitment to educational excellence
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold mb-2">50K+</div>
            <div className="text-lg opacity-90">Active Students</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold mb-2">200+</div>
            <div className="text-lg opacity-90">Expert Instructors</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold mb-2">500+</div>
            <div className="text-lg opacity-90">Courses Available</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold mb-2">95%</div>
            <div className="text-lg opacity-90">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;