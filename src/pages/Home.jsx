import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import { FaArrowRight, FaNewspaper, FaCalendarAlt, FaBullhorn, FaGraduationCap } from 'react-icons/fa';
import projectEducation from '../assets/images/project-education.png';
import projectHealthcare from '../assets/images/project-healthcare.png';
import galleryImg1 from '../assets/images/625100370_122141145410965974_8434407951299517801_n.jpg';
import galleryImg2 from '../assets/images/626425372_122141500490965974_5202334024337052767_n.jpg';
import galleryImg3 from '../assets/images/629309122_122141961452965974_8498870193709116066_n.jpg';

const Home = () => {
  const { t } = useTranslation();

  const featuredProjects = [
    {
      id: 1,
      title: 'Educational Development Initiative',
      description: 'Building schools and providing scholarships to underprivileged students',
      category: 'Education',
      status: 'ongoing',
      image: projectEducation
    },
    {
      id: 2,
      title: 'Healthcare Access Program',
      description: 'Establishing healthcare centers in rural areas',
      category: 'Healthcare',
      status: 'ongoing',
      image: projectHealthcare
    },
    {
      id: 3,
      title: 'Infrastructure Development',
      description: 'Road improvement and water supply projects',
      category: 'Infrastructure',
      status: 'completed',
      image: projectEducation // Fallback to education for now
    }
  ];

  const latestNews = [
    {
      id: 1,
      title: 'প্রফেসর গোলাম রাসুল নতুন কমিউনিটি প্রোগ্রাম চালু করেছেন',
      titleEn: 'Professor Golam Rasul Launches New Community Program',
      excerpt: 'ছোট ব্যবসা এবং উদ্যোক্তাদের সমর্থন করার জন্য নেতৃত্ব উদ্যোগ',
      date: '২০২৪-০২-১০',
      category: 'news',
      icon: FaNewspaper,
      image: galleryImg1
    },
    {
      id: 2,
      title: 'প্রেস রিলিজ: শিক্ষা নীতি বিবৃতি',
      titleEn: 'Press Release: Education Policy Statement',
      excerpt: 'যশোরে শিক্ষা ব্যবস্থার উন্নতির জন্য ব্যাপক দৃষ্টিভঙ্গি',
      date: '২০২৪-০২-০৮',
      category: 'press-release',
      icon: FaBullhorn,
      image: galleryImg2
    },
    {
      id: 3,
      title: 'কমিউনিটি এনগেজমেন্ট: টাউন হল মিটিং সফল',
      titleEn: 'Community Engagement: Town Hall Meeting Success',
      excerpt: 'শত শত নির্বাচনী এলাকার লোকজন জনসাধারণের ফোরামে অংশগ্রহণ করেছে',
      date: '২০২৪-০২-০৫',
      category: 'event',
      icon: FaCalendarAlt,
      image: galleryImg3
    }
  ];

  return (
    <div>
      <HeroSection />
      <StatsSection />

      {/* Featured Projects - Enhanced */}
      <section className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl pulse-slow"></div>
        </div>

        <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl">{t('home.featuredProjects')}</h2>
            <div className="w-24 h-1.5 mx-auto bg-gradient-to-r from-primary via-accent to-primary rounded-full shadow-lg shadow-primary/30"></div>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              সম্প্রদায়ের উন্নয়নে আমাদের প্রধান প্রকল্পসমূহ
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden bg-white shadow-xl rounded-2xl hover:shadow-2xl transition-all duration-500 card-hover border-2 border-transparent hover:border-primary/20"
              >
                <div className="relative h-64 overflow-hidden">
                  {/* Enhanced gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent z-10 opacity-60 group-hover:opacity-90 transition-opacity"></div>
                  
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Category badge with icon */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase bg-gradient-to-r from-primary to-primary-light backdrop-blur-md rounded-xl shadow-lg">
                      {index === 0 && <FaGraduationCap className="text-accent" />}
                      {index === 1 && <span className="text-accent">🏥</span>}
                      {index === 2 && <span className="text-accent">🏗️</span>}
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity shimmer z-20"></div>
                </div>
                
                <div className="p-8 relative">
                  {/* Status badge */}
                  <div className="mb-4">
                    <span className={`inline-flex items-center px-4 py-2 text-xs font-bold rounded-xl shadow-md ${
                      project.status === 'completed' 
                        ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700 border-2 border-green-200' 
                        : 'bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 border-2 border-blue-200'
                      }`}>
                      <span className={`w-2.5 h-2.5 mr-2 rounded-full animate-pulse ${
                        project.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                        }`}></span>
                      {project.status === 'completed' ? 'সম্পন্ন' : 'চলমান'}
                    </span>
                  </div>
                  
                  <h3 className="mb-4 text-2xl font-extrabold text-gray-900 leading-snug group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="mb-6 text-gray-600 leading-relaxed">{project.description}</p>
                  
                  <Link 
                    to="/achievements" 
                    className="inline-flex items-center gap-2 font-bold text-primary hover:text-primary-dark transition-all duration-300 group/link"
                  >
                    {t('common.readMore')} 
                    <FaArrowRight className="text-sm group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                  
                  {/* Decorative corner */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-accent/5 to-transparent rounded-tl-full"></div>
                </div>
              </motion.div>
            ))}
          </div>


          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              to="/achievements"
              className="inline-flex items-center gap-3 px-10 py-4 font-bold text-white transition-all transform rounded-2xl bg-gradient-to-r from-primary via-primary-light to-primary hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 shadow-lg group"
            >
              সকল প্রকল্প দেখুন
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl"
            >
              {t('home.latestNews')}
            </motion.h2>
            <div className="w-24 h-1.5 mx-auto bg-primary rounded-full"></div>
            <p className="mt-4 text-gray-600 text-lg">সাম্প্রতিক খবর এবং আপডেট</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group overflow-hidden transition-all bg-white shadow-lg rounded-2xl hover:shadow-2xl transform hover:-translate-y-2 duration-300"
              >
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary to-green-700">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-lg shadow-md">
                    <news.icon className="text-primary text-sm" />
                    <span className="text-xs font-bold text-gray-700 uppercase">{news.category}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/90 text-sm font-medium">{news.date}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-primary transition-colors leading-tight">
                    {news.title}
                  </h3>
                  <p className="mb-4 text-gray-600 line-clamp-3 leading-relaxed">{news.excerpt}</p>
                  <Link 
                    to="/news" 
                    className="inline-flex items-center font-semibold text-primary hover:gap-3 transition-all duration-300 group/link"
                  >
                    {t('common.readMore')} 
                    <FaArrowRight className="ml-2 text-sm group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-10 py-4 font-bold text-white transition-all transform rounded-xl bg-gradient-to-r from-primary to-green-700 hover:shadow-xl hover:scale-105 shadow-lg"
            >
              সকল সংবাদ দেখুন
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Call to Action - Enhanced */}
      <section className="relative py-24 text-white overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-gray-900">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-15">
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 45, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute w-96 h-96 bg-accent/50 rounded-full -top-48 -left-48 blur-3xl"
          ></motion.div>
          <motion.div 
            animate={{ 
              scale: [1.3, 1, 1.3],
              rotate: [0, -45, 0],
              opacity: [0.6, 0.3, 0.6]
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute w-96 h-96 bg-primary-light/50 rounded-full -bottom-48 -right-48 blur-3xl"
          ></motion.div>
        </div>

        {/* Light rays */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 0.5, 0.2], x: ['-100%', '200%'] }}
              transition={{ duration: 10 + i * 3, repeat: Infinity, delay: i * 3 }}
              className="absolute h-full w-40 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"
              style={{ top: `${i * 33}%` }}
            />
          ))}
        </div>

        <div className="relative px-4 mx-auto text-center max-w-4xl sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-3xl font-extrabold md:text-5xl"
          >
            কোনো প্রশ্ন আছে বা সহায়তা প্রয়োজন?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-10 text-lg md:text-xl text-green-50 max-w-2xl mx-auto leading-relaxed"
          >
            আমরা আপনার সেবা করতে এখানে আছি। যেকোনো সময় আমাদের সাথে যোগাযোগ করুন।
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 font-bold text-center transition-all transform bg-white rounded-xl text-primary hover:scale-105 hover:shadow-2xl shadow-xl"
            >
              যোগাযোগ করুন
              <FaArrowRight />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 font-bold text-center text-white transition-all transform border-2 border-white/50 backdrop-blur-sm rounded-xl hover:bg-white hover:text-primary hover:scale-105 shadow-lg"
            >
              আমাদের সেবা দেখুন
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
