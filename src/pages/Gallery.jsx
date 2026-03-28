import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaImage, FaVideo, FaPlay } from 'react-icons/fa';

const Gallery = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('photos');

  const photoAlbums = [
    {
      id: 1,
      title: 'Community Events 2024',
      description: 'Coverage of recent community gatherings and public meetings',
      date: '2024-02-01',
      imageCount: 25
    },
    {
      id: 2,
      title: 'Project Inaugurations',
      description: 'Opening and inauguration of completed projects',
      date: '2024-01-15',
      imageCount: 18
    },
    {
      id: 3,
      title: 'Educational Programs',
      description: 'Scholarship distributions and education initiatives',
      date: '2024-01-10',
      imageCount: 30
    },
    {
      id: 4,
      title: 'Healthcare Camps',
      description: 'Free medical camps and health awareness programs',
      date: '2023-12-20',
      imageCount: 22
    },
    {
      id: 5,
      title: 'Infrastructure Development',
      description: 'Road construction and development projects',
      date: '2023-12-01',
      imageCount: 15
    },
    {
      id: 6,
      title: 'Political Rallies',
      description: 'Public rallies and campaign events',
      date: '2023-11-15',
      imageCount: 40
    }
  ];

  const videos = [
    {
      id: 1,
      title: 'Vision Statement - Professor Golam Rasul',
      description: 'Personal message to constituents about future plans',
      duration: '8:45',
      views: 5000,
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Community Development Project Overview',
      description: 'Highlights of ongoing projects and initiatives',
      duration: '12:30',
      views: 3500,
      date: '2024-02-01'
    },
    {
      id: 3,
      title: 'Town Hall Meeting Highlights',
      description: 'Key moments from recent public forum',
      duration: '15:20',
      views: 4200,
      date: '2024-02-05'
    },
    {
      id: 4,
      title: 'Education Policy Discussion',
      description: 'Comprehensive vision for education reform',
      duration: '10:15',
      views: 2800,
      date: '2024-01-28'
    }
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="px-4 py-16 mx-auto mb-16 text-white max-w-7xl sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-green-800 rounded-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.gallery')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            Explore photos and videos from our events, projects, and community activities.
          </p>
        </motion.div>
      </section>

      {/* Tabs */}
      <section className="px-4 mx-auto mb-12 max-w-7xl sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setActiveTab('photos')}
            className={`flex items-center px-8 py-4 rounded-lg font-semibold transition-all ${
              activeTab === 'photos'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
            }`}
          >
            <FaImage className="mr-2" />
            Photo Gallery
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`flex items-center px-8 py-4 rounded-lg font-semibold transition-all ${
              activeTab === 'videos'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
            }`}
          >
            <FaVideo className="mr-2" />
            Video Gallery
          </button>
        </div>
      </section>

      {/* Photo Gallery */}
      {activeTab === 'photos' && (
        <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {photoAlbums.map((album, index) => (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="overflow-hidden transition-shadow bg-white shadow-lg rounded-xl hover:shadow-2xl cursor-pointer"
              >
                <div className="relative h-64 bg-gradient-to-br from-primary to-green-600">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <FaImage className="mx-auto mb-2 text-5xl" />
                      <p className="text-sm">Album Cover</p>
                      <p className="text-xs">Placeholder</p>
                    </div>
                  </div>
                  <div className="absolute px-3 py-1 text-sm font-semibold text-white rounded-full top-4 right-4 bg-black/50">
                    {album.imageCount} Photos
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-2 text-sm text-gray-500">{album.date}</div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">{album.title}</h3>
                  <p className="text-gray-600">{album.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Video Gallery */}
      {activeTab === 'videos' && (
        <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="overflow-hidden transition-shadow bg-white shadow-lg rounded-xl hover:shadow-2xl"
              >
                <div className="relative h-64 bg-gradient-to-br from-secondary to-red-700 cursor-pointer group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="flex items-center justify-center w-20 h-20 mx-auto mb-2 transition-transform bg-white rounded-full group-hover:scale-110">
                        <FaPlay className="text-3xl text-secondary" />
                      </div>
                      <p className="text-sm">Video Thumbnail</p>
                      <p className="text-xs">Placeholder</p>
                    </div>
                  </div>
                  <div className="absolute px-3 py-1 text-sm font-semibold text-white rounded-full bottom-4 right-4 bg-black/70">
                    {video.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2 text-sm text-gray-500">
                    <span>{video.date}</span>
                    <span>{video.views.toLocaleString()} views</span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">{video.title}</h3>
                  <p className="text-gray-600">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Gallery;
