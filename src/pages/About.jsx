import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaHeart, FaAward } from 'react-icons/fa';

const About = () => {
  const { t } = useTranslation();

  const timeline = [
    { year: 2020, event: 'Appointed as District Amir', description: 'Bangladesh Jamaat-e-Islami Jashore District' },
    { year: 2015, event: 'Joined Central Committee', description: 'Central Majlish-e-Shura Member' },
    { year: 2010, event: 'Community Leadership', description: 'Started major community development initiatives' },
    { year: 2000, event: 'Political Journey Begins', description: 'Entered active politics' }
  ];

  const values = [
    { icon: FaHeart, title: 'Service to Community', description: 'Dedicated to serving the people of Jashore' },
    { icon: FaBriefcase, title: 'Good Governance', description: 'Promoting transparency and accountability' },
    { icon: FaAward, title: 'Social Justice', description: 'Fighting for equality and fairness' },
    { icon: FaGraduationCap, title: 'Education First', description: 'Prioritizing education and knowledge' }
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="px-4 py-16 mx-auto text-white max-w-7xl sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-green-800 rounded-3xl">
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.about')}</h1>
            <p className="mb-4 text-xl leading-relaxed">
              Professor Golam Rasul is a dedicated political leader and public servant committed to the development and prosperity of Jashore District.
            </p>
            <p className="text-lg leading-relaxed text-gray-100">
              With over 30 years of experience in community service and political leadership, he has been instrumental in bringing positive change to countless lives.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden bg-white/10 backdrop-blur-sm rounded-2xl aspect-square"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="flex items-center justify-center w-48 h-48 mx-auto mb-4 text-8xl font-bold bg-white rounded-full text-primary">
                  GR
                </div>
                <p className="text-lg text-gray-200">Profile Photo</p>
                <p className="text-sm text-gray-300">Placeholder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Biography */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-center text-gray-900">Biography</h2>
        <div className="max-w-4xl mx-auto space-y-6 text-lg leading-relaxed text-gray-700">
          <p>
            Professor Golam Rasul was born in Jashore, Bangladesh. From an early age, he demonstrated a deep commitment to education and community service. His journey in public service began with grassroots initiatives focused on improving education and healthcare access in rural areas.
          </p>
          <p>
            Throughout his career, Professor Rasul has held various leadership positions within Bangladesh Jamaat-e-Islami, culminating in his appointment as the Jashore District Amir. He has also served as a Central Majlish-e-Shura Member, contributing to policy formulation and strategic planning at the national level.
          </p>
          <p>
            His work has touched thousands of lives, from establishing educational institutions to organizing healthcare camps and infrastructure development projects. He continues to be a voice for the people, advocating for their rights and working tirelessly for the betterment of Jashore-4 constituency.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center text-gray-900">Core Values & Philosophy</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 text-center bg-white shadow-lg rounded-xl"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-white rounded-full bg-primary">
                  <value.icon size={32} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center text-gray-900">Political Journey</h2>
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pb-8 mb-8 border-l-4 border-primary last:pb-0 last:mb-0"
              >
                <div className="ml-8">
                  <div className="absolute flex items-center justify-center w-8 h-8 bg-white border-4 rounded-full -left-4 border-primary">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                  <div className="p-6 bg-white shadow-lg rounded-xl">
                    <span className="inline-block px-3 py-1 mb-2 text-sm font-bold text-white rounded-full bg-primary">
                      {item.year}
                    </span>
                    <h3 className="mb-2 text-xl font-bold text-gray-900">{item.event}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
