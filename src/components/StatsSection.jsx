import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaStar, FaProjectDiagram, FaUsers, FaHandshake } from 'react-icons/fa';

const StatsSection = () => {
  const { t } = useTranslation();

  const stats = [
    { 
      id: 1, 
      value: '30+', 
      label: t('home.stats.yearsOfService'), 
      icon: FaStar,
      color: 'bg-blue-500'
    },
    { 
      id: 2, 
      value: '150+', 
      label: t('home.stats.projectsCompleted'), 
      icon: FaProjectDiagram,
      color: 'bg-green-500'
    },
    { 
      id: 3, 
      value: '500K+', 
      label: t('home.stats.communitiesServed'), 
      icon: FaUsers,
      color: 'bg-purple-500'
    },
    { 
      id: 4, 
      value: '100K+', 
      label: t('home.stats.supporters'), 
      icon: FaHandshake,
      color: 'bg-red-500'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 text-center transition-shadow bg-white shadow-lg rounded-xl hover:shadow-2xl"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 mb-4 text-white rounded-full ${stat.color}`}>
                <stat.icon size={32} />
              </div>
              <h3 className="mb-2 text-4xl font-bold text-primary">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
