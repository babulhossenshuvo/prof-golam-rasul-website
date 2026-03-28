import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic will be added here
    alert('Form submitted! (Email integration pending)');
    console.log('Form data:', formData);
  };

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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('contact.title')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            We're here to listen and help. Reach out to us with your questions, concerns, or feedback.
          </p>
        </motion.div>
      </section>

      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Contact Information */}
          <div className="space-y-6 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-6 text-2xl font-bold text-gray-900">{t('contact.getInTouch')}</h2>

              {/* Office Address */}
              <div className="p-6 mb-6 transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-full bg-primary/10">
                    <FaMapMarkerAlt className="text-xl text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-900">{t('contact.officeAddress')}</h3>
                    <p className="text-gray-600">Jashore, Bangladesh</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="p-6 mb-6 transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-full bg-primary/10">
                    <FaPhone className="text-xl text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-900">{t('contact.phone')}</h3>
                    <p className="text-gray-600">+880-1234-567890</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="p-6 mb-6 transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-full bg-primary/10">
                    <FaEnvelope className="text-xl text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-900">{t('contact.email')}</h3>
                    <p className="text-gray-600">office@prof-golamrasul.com</p>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="p-6 transition-shadow bg-white shadow-lg rounded-xl hover:shadow-xl">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-full bg-primary/10">
                    <FaClock className="text-xl text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-900">{t('contact.operatingHours')}</h3>
                    <p className="text-gray-600">Monday - Friday: 09:00 AM - 06:00 PM</p>
                    <p className="text-gray-600">Weekend: Closed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-white shadow-xl lg:col-span-2 rounded-2xl"
          >
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block mb-2 font-semibold text-gray-700">
                  {t('contact.name')} *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">
                  {t('contact.email')} *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block mb-2 font-semibold text-gray-700">
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block mb-2 font-semibold text-gray-700">
                  {t('contact.subject')} *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="service">Service Request</option>
                  <option value="complaint">Complaint</option>
                  <option value="feedback">Feedback</option>
                  <option value="media">Media Inquiry</option>
                  <option value="support">Support/Volunteer</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block mb-2 font-semibold text-gray-700">
                  {t('contact.message')} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex items-center justify-center w-full px-8 py-4 font-semibold text-white transition-all transform rounded-lg bg-primary hover:bg-primary/90 hover:scale-105"
              >
                <FaPaperPlane className="mr-2" />
                {t('contact.send')}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <div className="h-96 bg-gray-200 rounded-2xl">
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <FaMapMarkerAlt className="mx-auto mb-4 text-5xl" />
                <p className="text-lg font-semibold">Google Maps Integration</p>
                <p className="text-sm">Map will be displayed here</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
