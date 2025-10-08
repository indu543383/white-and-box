import React, { useState } from 'react';
import { Clock, Users, Star, Filter } from 'lucide-react';
import CourseCard from './CourseCard';

const FeaturedCourses: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'programming', name: 'Programming' },
    { id: 'design', name: 'Design' },
    { id: 'business', name: 'Business' },
    { id: 'science', name: 'Science' },
  ];

  const courses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      category: "programming",
      price: 89,
      originalPrice: 129,
      rating: 4.9,
      students: 15420,
      duration: "42 hours",
      level: "Beginner",
      image: "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Learn HTML, CSS, JavaScript, React, and Node.js from scratch"
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass",
      instructor: "Michael Chen",
      category: "design",
      price: 79,
      originalPrice: 119,
      rating: 4.8,
      students: 8930,
      duration: "38 hours",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Master modern design principles and create stunning user experiences"
    },
    {
      id: 3,
      title: "Digital Marketing Strategy",
      instructor: "Emily Rodriguez",
      category: "business",
      price: 69,
      originalPrice: 99,
      rating: 4.7,
      students: 12560,
      duration: "35 hours",
      level: "Beginner",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Build effective marketing campaigns and grow your online presence"
    },
    {
      id: 4,
      title: "Data Science with Python",
      instructor: "David Kim",
      category: "programming",
      price: 99,
      originalPrice: 149,
      rating: 4.9,
      students: 9870,
      duration: "50 hours",
      level: "Advanced",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Learn data analysis, visualization, and machine learning with Python"
    },
    {
      id: 5,
      title: "Physics Fundamentals",
      instructor: "Dr. Amanda White",
      category: "science",
      price: 59,
      originalPrice: 89,
      rating: 4.6,
      students: 5430,
      duration: "28 hours",
      level: "Beginner",
      image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Master the fundamental concepts of physics with interactive examples"
    },
    {
      id: 6,
      title: "Mobile App Development",
      instructor: "James Wilson",
      category: "programming",
      price: 95,
      originalPrice: 139,
      rating: 4.8,
      students: 7650,
      duration: "45 hours",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Build native mobile apps for iOS and Android using React Native"
    }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Featured Courses
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover our most popular courses designed by industry experts to help you 
          achieve your learning goals and advance your career.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-16">
        <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl">
          View All Courses
        </button>
      </div>
    </div>
  );
};

export default FeaturedCourses;