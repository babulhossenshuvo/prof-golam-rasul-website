import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaHospital, FaRoad, FaBriefcase, FaLeaf, FaBalanceScale } from 'react-icons/fa';

const Platform = () => {
  const { t } = useTranslation();

  const policies = [
    {
      icon: FaGraduationCap,
      title: 'Education Reform',
      description: 'Improving access to quality education, building new schools, and providing scholarships to underprivileged students.',
      points: [
        'Establish modern educational institutions',
        'Scholarship programs for deserving students',
        'Teacher training and development',
        'Digital literacy programs'
      ],
      color: 'bg-blue-500'
    },
    {
      icon: FaHospital,
      title: 'Healthcare Access',
      description: 'Ensuring quality healthcare facilities are available to all citizens, especially in rural areas.',
      points: [
        'Build community health centers',
        'Free medical camps and checkups',
        'Affordable medicine programs',
        'Emergency medical services'
      ],
      color: 'bg-red-500'
    },
    {
      icon: FaRoad,
      title: 'Infrastructure Development',
      description: 'Modernizing roads, bridges, and public utilities to improve connectivity and quality of life.',
      points: [
        'Road construction and maintenance',
        'Clean water supply projects',
        'Electricity infrastructure',
        'Public transportation improvements'
      ],
      color: 'bg-gray-600'
    },
    {
      icon: FaBriefcase,
      title: 'Economic Growth',
      description: 'Creating job opportunities, supporting small businesses, and promoting entrepreneurship.',
      points: [
        'Small business support programs',
        'Skill development initiatives',
        'Market development',
        'Investment attraction'
      ],
      color: 'bg-green-600'
    },
    {
      icon: FaLeaf,
      title: 'Environmental Protection',
      description: 'Promoting sustainable development and protecting our natural resources for future generations.',
      points: [
        'Tree plantation drives',
        'Waste management systems',
        'Clean energy initiatives',
        'Water body conservation'
      ],
      color: 'bg-green-500'
    },
    {
      icon: FaBalanceScale,
      title: 'Social Justice',
      description: 'Ensuring equality, fairness, and justice for all members of our community.',
      points: [
        'Legal aid for underprivileged',
        'Women empowerment programs',
        'Youth development initiatives',
        'Senior citizen welfare'
      ],
      color: 'bg-purple-600'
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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.platform')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            Our vision for Jashore-4 is rooted in sustainable development, social justice, and inclusive growth. 
            Together, we can build a prosperous future for all.
          </p>
        </motion.div>
      </section>

      {/* Vision Statement */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <div className="p-8 bg-white shadow-xl rounded-2xl md:p-12">
          <h2 className="mb-6 text-3xl font-bold text-center text-gray-900">Vision for Jashore-4</h2>
          <p className="max-w-4xl mx-auto text-lg leading-relaxed text-center text-gray-700">
            To transform Jashore-4 into a model constituency where every citizen has access to quality education, 
            healthcare, and economic opportunities. We envision a community built on the principles of justice, 
            equity, and sustainable development, where traditional values meet modern progress.
          </p>
        </div>
      </section>

      {/* Key Policies */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-12 text-3xl font-bold text-center text-gray-900">Key Policy Areas</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {policies.map((policy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden transition-all bg-white shadow-lg rounded-2xl hover:shadow-2xl"
            >
              <div className={`${policy.color} p-6 text-white`}>
                <policy.icon className="mb-4 text-5xl" />
                <h3 className="text-2xl font-bold">{policy.title}</h3>
              </div>
              <div className="p-6">
                <p className="mb-4 text-gray-700">{policy.description}</p>
                <ul className="space-y-2">
                  {policy.points.map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2 text-primary">✓</span>
                      <span className="text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Development Plan */}
      <section className="px-4 py-16 mx-auto mt-16 max-w-7xl sm:px-6 lg:px-8 bg-gray-50 rounded-3xl">
        <h2 className="mb-12 text-3xl font-bold text-center text-gray-900">Development Roadmap</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-2xl font-bold text-white rounded-full bg-primary">1</div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Short Term (1-2 Years)</h3>
            <ul className="space-y-2 text-left text-gray-600">
              <li>• Emergency healthcare facilities</li>
              <li>• Road repair initiatives</li>
              <li>• Education support programs</li>
              <li>• Job creation drives</li>
            </ul>
          </div>
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-2xl font-bold text-white rounded-full bg-primary">2</div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Medium Term (3-5 Years)</h3>
            <ul className="space-y-2 text-left text-gray-600">
              <li>• New schools and colleges</li>
              <li>• Community health centers</li>
              <li>• Infrastructure projects</li>
              <li>• Skill development centers</li>
            </ul>
          </div>
          <div className="p-6 text-center bg-white shadow-lg rounded-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-2xl font-bold text-white rounded-full bg-primary">3</div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Long Term (5+ Years)</h3>
            <ul className="space-y-2 text-left text-gray-600">
              <li>• Modern university campus</li>
              <li>• Specialized hospitals</li>
              <li>• Industrial development</li>
              <li>• Smart city initiatives</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Platform;
