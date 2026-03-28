import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaArrowRight, FaClock, FaUser } from 'react-icons/fa';

const News = () => {
  const { t } = useTranslation();

  const newsArticles = [
    {
      id: 1,
      title: 'Professor Golam Rasul Launches New Community Program',
      excerpt: 'Leading initiative to support small businesses and entrepreneurs in Jashore District',
      date: '2024-02-10',
      author: 'Press Office',
      category: 'News',
      featured: true
    },
    {
      id: 2,
      title: 'Press Release: Education Policy Statement',
      excerpt: 'Comprehensive vision for improving education system in Jashore with focus on quality and accessibility',
      date: '2024-02-08',
      author: 'Policy Team',
      category: 'Press Release',
      featured: false
    },
    {
      id: 3,
      title: 'Community Engagement: Town Hall Meeting Success',
      excerpt: 'Hundreds of constituents participated in public forum to discuss local development issues',
      date: '2024-02-05',
      author: 'Community Affairs',
      category: 'Event',
      featured: false
    },
    {
      id: 4,
      title: 'Healthcare Initiative: Free Medical Camp',
      excerpt: 'Over 500 patients received free medical checkups and medicines at rural health camp',
      date: '2024-02-01',
      author: 'Health Team',
      category: 'News',
      featured: false
    },
    {
      id: 5,
      title: 'Education Support: Scholarship Distribution',
      excerpt: '100 deserving students awarded scholarships for higher education',
      date: '2024-01-28',
      author: 'Education Team',
      category: 'News',
      featured: false
    },
    {
      id: 6,
      title: 'Infrastructure Update: Road Construction Progress',
      excerpt: 'Major road development project reaches 75% completion ahead of schedule',
      date: '2024-01-25',
      author: 'Development Team',
      category: 'Update',
      featured: false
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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.news')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            Stay updated with the latest news, announcements, and press releases from our office.
          </p>
        </motion.div>
      </section>

      {/* Featured Article */}
      {newsArticles.filter(article => article.featured).map((article) => (
        <section key={article.id} className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden bg-white shadow-2xl rounded-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-64 lg:h-auto bg-gradient-to-br from-secondary to-red-700">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-white">
                    <p className="text-lg font-semibold">Featured Image</p>
                    <p className="mt-2 text-sm">Placeholder</p>
                  </div>
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-white rounded-full bg-secondary">
                  Featured
                </span>
                <h2 className="mb-4 text-3xl font-bold text-gray-900">{article.title}</h2>
                <div className="flex items-center mb-4 space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <FaClock className="mr-1" /> {article.date}
                  </span>
                  <span className="flex items-center">
                    <FaUser className="mr-1" /> {article.author}
                  </span>
                </div>
                <p className="mb-6 text-lg leading-relaxed text-gray-700">{article.excerpt}</p>
                <button className="inline-flex items-center px-6 py-3 font-semibold text-white transition-all transform rounded-lg bg-primary hover:bg-primary/90 hover:scale-105">
                  {t('common.readMore')} <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      ))}

      {/* News Grid */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-900">Recent Articles</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {newsArticles.filter(article => !article.featured).map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden transition-shadow bg-white shadow-lg rounded-xl hover:shadow-2xl"
            >
              <div className="h-48 bg-gradient-to-br from-primary to-green-600">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-white">
                    <p className="text-sm">Article Image</p>
                    <p className="mt-2 text-xs">Placeholder</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                  {article.category}
                </span>
                <h3 className="mb-3 text-xl font-bold text-gray-900 line-clamp-2">{article.title}</h3>
                <div className="flex items-center mb-3 space-x-4 text-xs text-gray-500">
                  <span className="flex items-center">
                    <FaClock className="mr-1" /> {article.date}
                  </span>
                </div>
                <p className="mb-4 text-gray-600 line-clamp-3">{article.excerpt}</p>
                <button className="inline-flex items-center font-semibold text-primary hover:text-primary/80">
                  {t('common.readMore')} <FaArrowRight className="ml-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default News;
