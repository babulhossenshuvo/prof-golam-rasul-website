import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaExclamationTriangle, FaHandsHelping, FaLightbulb, FaQuestionCircle } from 'react-icons/fa';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 'complaint',
      icon: FaExclamationTriangle,
      title: 'File a Complaint/Grievance',
      description: 'Submit complaints or grievances related to public services, infrastructure, or administrative issues',
      color: 'bg-red-500'
    },
    {
      id: 'service-request',
      icon: FaHandsHelping,
      title: 'Service Request',
      description: 'Request assistance for certificates, government services, healthcare, education, or business support',
      color: 'bg-blue-500'
    },
    {
      id: 'suggestion',
      icon: FaLightbulb,
      title: 'Submit Feedback/Suggestion',
      description: 'Share your ideas and suggestions for community development and improvement',
      color: 'bg-green-500'
    }
  ];

  const faqs = [
    {
      question: 'How do I file a complaint?',
      answer: 'You can file a complaint using our online form below or by visiting our office during operating hours. All complaints are reviewed and addressed within 7 business days.'
    },
    {
      question: 'What is the expected response time?',
      answer: 'We typically respond to queries within 7 business days. Urgent matters are prioritized and handled more quickly.'
    },
    {
      question: 'Can I track my service request?',
      answer: 'Yes, upon submission you will receive a reference number that you can use to track the status of your request.'
    },
    {
      question: 'What services are available?',
      answer: 'We provide assistance with birth/death certificates, education support, healthcare access, business support, and various other government and community services.'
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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.services')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            We are here to serve you. Access various services and submit your queries, complaints, or suggestions.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-12 text-3xl font-bold text-center text-gray-900">Our Services</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden transition-all bg-white shadow-lg rounded-2xl hover:shadow-2xl"
            >
              <div className={`${service.color} p-8 text-white text-center`}>
                <service.icon className="mx-auto mb-4 text-6xl" />
                <h3 className="text-2xl font-bold">{service.title}</h3>
              </div>
              <div className="p-6">
                <p className="mb-6 text-gray-700">{service.description}</p>
                <button className="w-full px-6 py-3 font-semibold text-white transition-colors rounded-lg bg-primary hover:bg-primary/90">
                  Start Request
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <div className="p-8 bg-gray-50 rounded-2xl md:p-12">
          <div className="flex items-center justify-center mb-8">
            <FaQuestionCircle className="mr-3 text-4xl text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-white shadow-md rounded-xl"
              >
                <h3 className="mb-3 text-xl font-bold text-gray-900">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Hours & Contact */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="p-8 text-white bg-gradient-to-br from-primary to-green-700 rounded-2xl">
            <h3 className="mb-4 text-2xl font-bold">Office Hours</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-semibold">09:00 AM - 06:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday - Sunday:</span>
                <span className="font-semibold">Closed</span>
              </div>
            </div>
          </div>
          <div className="p-8 text-white bg-gradient-to-br from-secondary to-red-700 rounded-2xl">
            <h3 className="mb-4 text-2xl font-bold">Contact Information</h3>
            <div className="space-y-3">
              <div>
                <span className="block text-sm text-gray-200">Phone:</span>
                <span className="font-semibold">+880-1234-567890</span>
              </div>
              <div>
                <span className="block text-sm text-gray-200">Email:</span>
                <span className="font-semibold">office@prof-golamrasul.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
