import React from 'react';
import { Clock, Users, Star, Play } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  instructor: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  students: number;
  duration: string;
  level: string;
  image: string;
  description: string;
}

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const discountPercentage = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform duration-200">
            <Play className="w-6 h-6 fill-current" />
          </button>
        </div>
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-semibold">
            {discountPercentage}% OFF
          </div>
        )}
        
        {/* Level Badge */}
        <div className="absolute top-3 right-3 bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
          {course.level}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <div className="text-blue-600 text-sm font-medium mb-2 capitalize">
          {course.category}
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {course.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        
        {/* Instructor */}
        <div className="text-gray-700 text-sm mb-4">
          By <span className="font-medium">{course.instructor}</span>
        </div>
        
        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{course.rating}</span>
          </div>
        </div>
        
        {/* Price and Enroll */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">
              ${course.price}
            </span>
            {course.originalPrice > course.price && (
              <span className="text-gray-500 line-through">
                ${course.originalPrice}
              </span>
            )}
          </div>
          
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;