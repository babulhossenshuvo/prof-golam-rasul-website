import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGraduationCap, FaHospital, FaRoad, FaUsers } from 'react-icons/fa';

const Achievements = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects', icon: FaUsers },
    { id: 'education', name: 'Education', icon: FaGraduationCap },
    { id: 'healthcare', name: 'Healthcare', icon: FaHospital },
    { id: 'infrastructure', name: 'Infrastructure', icon: FaRoad }
  ];

  const projects = [
    {
      id: 1,
      title: 'Jashore Model College Construction',
      category: 'education',
      description: 'Established a world-class educational institution serving over 2,000 students',
      status: 'completed',
      year: '2018',
      impact: '2000+ Students',
      investment: '5 Crore Taka'
    },
    {
      id: 2,
      title: 'Rural Health Center Network',
      category: 'healthcare',
      description: 'Bringing healthcare to remote areas with 20 health centers',
      status: 'ongoing',
      year: '2020',
      impact: '50,000+ Patients',
      investment: '3 Crore Taka'
    },
    {
      id: 3,
      title: 'Road Infrastructure Project',
      category: 'infrastructure',
      description: 'Improved connectivity with 50km of new roads',
      status: 'completed',
      year: '2019',
      impact: '100+ Villages',
      investment: '8 Crore Taka'
    },
    {
      id: 4,
      title: 'Scholarship Program',
      category: 'education',
      description: 'Providing educational support to underprivileged students',
      status: 'ongoing',
      year: '2015',
      impact: '5000+ Students',
      investment: '2 Crore Taka'
    },
    {
      id: 5,
      title: 'Free Medical Camp Initiative',
      category: 'healthcare',
      description: 'Regular health checkups and medicine distribution',
      status: 'ongoing',
      year: '2017',
      impact: '30,000+ Beneficiaries',
      investment: '1 Crore Taka'
    },
    {
      id: 6,
      title: 'Clean Water Supply Project',
      category: 'infrastructure',
      description: 'Safe drinking water access for rural communities',
      status: 'completed',
      year: '2021',
      impact: '200+ Villages',
      investment: '4 Crore Taka'
    }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.achievements')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            Discover the transformative projects and initiatives that have made a real difference in our community.
          </p>
        </motion.div>
      </section>

      {/* Statistics */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <h3 className="mb-2 text-4xl font-bold text-primary">150+</h3>
            <p className="text-gray-600">Total Projects</p>
          </div>
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <h3 className="mb-2 text-4xl font-bold text-green-600">120+</h3>
            <p className="text-gray-600">Completed</p>
          </div>
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <h3 className="mb-2 text-4xl font-bold text-blue-600">30+</h3>
            <p className="text-gray-600">Ongoing</p>
          </div>
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <h3 className="mb-2 text-4xl font-bold text-purple-600">500K+</h3>
            <p className="text-gray-600">Beneficiaries</p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 mx-auto mb-12 max-w-7xl sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              <category.icon className="mr-2" />
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden bg-white shadow-lg rounded-xl hover:shadow-2xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-primary to-green-600">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-white">
                    <p className="text-sm font-semibold">Project Image</p>
                    <p className="mt-2 text-xs">Placeholder</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    project.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                  </span>
                  <span className="text-sm text-gray-500">{project.year}</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{project.title}</h3>
                <p className="mb-4 text-gray-600">{project.description}</p>
                <div className="pt-4 space-y-2 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Impact:</span>
                    <span className="font-semibold text-primary">{project.impact}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Investment:</span>
                    <span className="font-semibold text-primary">{project.investment}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Achievements;
