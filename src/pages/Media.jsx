import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaDownload, FaNewspaper, FaFileAlt, FaImage, FaVideo } from 'react-icons/fa';

const Media = () => {
  const { t } = useTranslation();

  const pressReleases = [
    {
      id: 1,
      title: 'Education Policy Reform Announcement',
      date: '2024-02-08',
      description: 'Comprehensive vision for improving education system in Jashore District',
      type: 'Press Release'
    },
    {
      id: 2,
      title: 'Infrastructure Development Update',
      date: '2024-02-01',
      description: 'Major road construction project reaches significant milestone',
      type: 'Press Release'
    },
    {
      id: 3,
      title: 'Healthcare Initiative Launch',
      date: '2024-01-25',
      description: 'New health centers to be established in rural areas',
      type: 'Press Release'
    }
  ];

  const mediaResources = [
    {
      id: 1,
      title: 'Official Biography',
      description: 'Complete professional biography and background information',
      icon: FaFileAlt,
      type: 'PDF',
      size: '2.5 MB'
    },
    {
      id: 2,
      title: 'High-Resolution Photos',
      description: 'Professional photographs for media use',
      icon: FaImage,
      type: 'ZIP',
      size: '15 MB'
    },
    {
      id: 3,
      title: 'Political Platform Document',
      description: 'Detailed policy positions and vision statement',
      icon: FaFileAlt,
      type: 'PDF',
      size: '5 MB'
    },
    {
      id: 4,
      title: 'Video Clips Package',
      description: 'Collection of speeches and event coverage',
      icon: FaVideo,
      type: 'ZIP',
      size: '250 MB'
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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.media')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            Access press releases, media resources, and official statements for journalists and media professionals.
          </p>
        </motion.div>
      </section>

      {/* Press Releases */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-900">Press Releases</h2>
        <div className="space-y-6">
          {pressReleases.map((release, index) => (
            <motion.div
              key={release.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl"
            >
              <div className="flex flex-col justify-between md:flex-row md:items-center">
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center mb-2">
                    <FaNewspaper className="mr-2 text-primary" />
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                      {release.type}
                    </span>
                    <span className="ml-4 text-sm text-gray-500">{release.date}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{release.title}</h3>
                  <p className="text-gray-600">{release.description}</p>
                </div>
                <button className="flex items-center px-6 py-3 font-semibold text-white transition-colors rounded-lg bg-primary hover:bg-primary/90 whitespace-nowrap">
                  <FaDownload className="mr-2" />
                  Download
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Media Resources */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-900">Media Kit & Resources</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {mediaResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl"
            >
              <div className="flex items-start space-x-4">
                <div className="flex items-center justify-center flex-shrink-0 w-16 h-16 rounded-full bg-primary/10">
                  <resource.icon className="text-2xl text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{resource.title}</h3>
                  <p className="mb-3 text-gray-600">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <span className="font-semibold">{resource.type}</span> • {resource.size}
                    </div>
                    <button className="flex items-center px-4 py-2 font-semibold text-white transition-colors rounded-lg bg-primary hover:bg-primary/90">
                      <FaDownload className="mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Media Contact */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="p-8 text-white bg-gradient-to-r from-primary to-green-800 rounded-2xl md:p-12">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-bold">Media Inquiries</h2>
            <p className="max-w-2xl mx-auto mb-8 text-lg">
              For media inquiries, interview requests, or additional information, please contact our press office.
            </p>
            <div className="space-y-2">
              <p className="text-xl font-semibold">Press Office</p>
              <p>Email: media@prof-golamrasul.com</p>
              <p>Phone: +880-1234-567890</p>
              <p>Available: Monday - Friday, 09:00 AM - 06:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Media;
