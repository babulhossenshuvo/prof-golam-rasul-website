import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';

const Events = () => {
  const { t } = useTranslation();

  const upcomingEvents = [
    {
      id: 1,
      title: 'Public Town Hall Meeting - Jashore District',
      description: 'Community engagement and public forum to discuss local issues and development plans',
      date: '2024-03-15',
      time: '10:00 AM - 12:00 PM',
      location: 'Community Center, Jashore',
      attendees: 500,
      type: 'Public Meeting',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Educational Seminar: Islamic Principles in Governance',
      description: 'Educational discussion on Islamic values in modern politics and governance',
      date: '2024-03-20',
      time: '03:00 PM - 05:00 PM',
      location: 'Jashore Model College, Auditorium',
      attendees: 300,
      type: 'Seminar',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'Youth Leadership Workshop',
      description: 'Empowering young leaders with skills and knowledge for community service',
      date: '2024-03-25',
      time: '09:00 AM - 04:00 PM',
      location: 'Youth Development Center',
      attendees: 150,
      type: 'Workshop',
      status: 'upcoming'
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: 'Free Medical Camp',
      description: 'Comprehensive health checkups and free medicine distribution',
      date: '2024-02-05',
      location: 'Rural Health Center',
      attendees: 500,
      type: 'Healthcare',
      status: 'completed'
    },
    {
      id: 5,
      title: 'Scholarship Award Ceremony',
      description: 'Distribution of scholarships to deserving students',
      date: '2024-01-28',
      location: 'District Hall',
      attendees: 200,
      type: 'Education',
      status: 'completed'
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
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{t('nav.events')}</h1>
          <p className="max-w-3xl mx-auto text-xl leading-relaxed">
            Join us at our upcoming events and community gatherings. Your participation makes a difference.
          </p>
        </motion.div>
      </section>

      {/* Upcoming Events */}
      <section className="px-4 mx-auto mb-16 max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-900">{t('home.upcomingEvents')}</h2>
        <div className="space-y-6">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden bg-white shadow-lg rounded-xl hover:shadow-2xl transition-shadow"
            >
              <div className="grid grid-cols-1 md:grid-cols-4">
                <div className="p-8 text-center text-white bg-gradient-to-br from-primary to-green-700">
                  <div className="mb-2 text-5xl font-bold">
                    {new Date(event.date).getDate()}
                  </div>
                  <div className="text-xl">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                  <div className="mt-2 text-sm">
                    {new Date(event.date).getFullYear()}
                  </div>
                </div>
                <div className="p-8 md:col-span-3">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                        {event.type}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">{event.title}</h3>
                    </div>
                  </div>
                  <p className="mb-4 text-gray-600">{event.description}</p>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div className="flex items-center text-gray-600">
                      <FaClock className="mr-2 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-2 text-primary" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaUsers className="mr-2 text-primary" />
                      <span>{event.attendees} Expected</span>
                    </div>
                  </div>
                  <button className="px-6 py-2 mt-4 font-semibold text-white transition-colors rounded-lg bg-primary hover:bg-primary/90">
                    Register Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Past Events */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-900">Past Events</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {pastEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-white shadow-lg rounded-xl"
            >
              <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                Completed
              </span>
              <h3 className="mb-2 text-xl font-bold text-gray-900">{event.title}</h3>
              <p className="mb-4 text-gray-600">{event.description}</p>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <FaCalendar className="mr-2 text-primary" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="mr-2 text-primary" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center">
                  <FaUsers className="mr-2 text-primary" />
                  <span>{event.attendees} Attended</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Events;
