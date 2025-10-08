import React, { useState } from 'react';
import { Download, Play, FileText, Video, BookOpen, Search } from 'lucide-react';

const Resources: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const resourceTypes = [
    { id: 'all', name: 'All Resources', icon: BookOpen },
    { id: 'videos', name: 'Video Tutorials', icon: Video },
    { id: 'documents', name: 'Study Materials', icon: FileText },
    { id: 'interactive', name: 'Interactive Content', icon: Play }
  ];

  const resources = [
    {
      id: 1,
      title: "Complete JavaScript Guide",
      type: "documents",
      format: "PDF",
      size: "2.4 MB",
      downloads: 15420,
      image: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Comprehensive guide covering JavaScript fundamentals to advanced concepts"
    },
    {
      id: 2,
      title: "React Hooks Masterclass",
      type: "videos",
      format: "MP4",
      duration: "2h 45m",
      views: 28930,
      image: "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Deep dive into React Hooks with practical examples and best practices"
    },
    {
      id: 3,
      title: "UI/UX Design Principles",
      type: "documents",
      format: "PDF",
      size: "3.1 MB",
      downloads: 9870,
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Essential design principles every designer should know"
    },
    {
      id: 4,
      title: "Python Data Structures",
      type: "interactive",
      format: "Interactive",
      exercises: 25,
      completions: 12540,
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Hands-on practice with Python data structures and algorithms"
    },
    {
      id: 5,
      title: "Marketing Strategy Templates",
      type: "documents",
      format: "PDF",
      size: "1.8 MB",
      downloads: 7650,
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Ready-to-use templates for creating effective marketing strategies"
    },
    {
      id: 6,
      title: "Web Development Bootcamp",
      type: "videos",
      format: "MP4",
      duration: "12h 30m",
      views: 45620,
      image: "https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Complete web development course from beginner to advanced"
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesTab = activeTab === 'all' || resource.type === activeTab;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Learning Resources
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Access our comprehensive library of study materials, video tutorials, 
          and interactive content to enhance your learning experience.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md mx-auto mb-8">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search resources..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Resource Type Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {resourceTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveTab(type.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              activeTab === type.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <type.icon className="w-5 h-5" />
            <span>{type.name}</span>
          </button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {filteredResources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="relative">
              <img
                src={resource.image}
                alt={resource.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                {resource.type === 'videos' ? (
                  <button className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform duration-200">
                    <Play className="w-6 h-6 fill-current" />
                  </button>
                ) : resource.type === 'interactive' ? (
                  <button className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform duration-200">
                    <Play className="w-6 h-6" />
                  </button>
                ) : (
                  <button className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform duration-200">
                    <Download className="w-6 h-6" />
                  </button>
                )}
              </div>
              
              {/* Format Badge */}
              <div className="absolute top-3 right-3 bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                {resource.format}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {resource.description}
              </p>
              
              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                {resource.type === 'videos' && (
                  <>
                    <span>Duration: {resource.duration}</span>
                    <span>{resource.views?.toLocaleString()} views</span>
                  </>
                )}
                
                {resource.type === 'documents' && (
                  <>
                    <span>Size: {resource.size}</span>
                    <span>{resource.downloads?.toLocaleString()} downloads</span>
                  </>
                )}
                
                {resource.type === 'interactive' && (
                  <>
                    <span>{resource.exercises} exercises</span>
                    <span>{resource.completions?.toLocaleString()} completed</span>
                  </>
                )}
              </div>
              
              {/* Action Button */}
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2">
                {resource.type === 'videos' ? (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Watch Now</span>
                  </>
                ) : resource.type === 'interactive' ? (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Start Practice</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center">
        <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl">
          Load More Resources
        </button>
      </div>
    </div>
  );
};

export default Resources;