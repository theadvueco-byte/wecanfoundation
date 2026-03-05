import { motion } from 'motion/react';
import {
  Target,
  Heart,
  Users,
  BookOpen,
  Lightbulb,
  Award,
  CheckCircle,
  Calendar,
} from 'lucide-react';

const objectives = [
  'Improve education access',
  'Support poor families',
  'Empower women',
  'Promote health awareness',
  'Encourage community participation',
];

const beliefs = [
  'Equal opportunities for all',
  'Community empowerment',
  'Social harmony',
  'Access to education',
  'Sustainable development',
];

const timeline = [
  {
    year: '2019',
    title: 'Community Association Established',
    description:
      'Residents resettled in Perumbakkam TNUHDB Tenements established a welfare association.',
  },
  {
    year: '2024',
    title: 'Foundation Officially Launched',
    description:
      'We Can Help Foundation was officially registered to support over 200+ buildings in the Perumbakkam project area.',
  },
  {
    year: 'Present',
    title: 'Expanding Our Reach',
    description:
      'Actively running educational programs, medical camps, and skill development initiatives.',
  },
];

const focusAreas = [
  { icon: BookOpen, title: 'Educational Programs', color: 'from-blue-500 to-blue-600' },
  { icon: Users, title: 'Evening Tuition Centers', color: 'from-green-500 to-green-600' },
  { icon: Lightbulb, title: 'Environmental Initiatives', color: 'from-yellow-500 to-yellow-600' },
  { icon: Heart, title: 'Medical Camps', color: 'from-red-500 to-red-600' },
  { icon: Award, title: 'Skill Development', color: 'from-purple-500 to-purple-600' },
];

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 -z-10"></div>
        <div className="absolute inset-0 opacity-10 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400 rounded-full filter blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="heading-font text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              About{' '}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                We Can Help Foundation
              </span>
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Empowering communities through compassion, education, and sustainable development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-50 to-green-50 p-8 md:p-12 rounded-3xl shadow-lg"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="w-9 h-9 text-white" fill="white" />
                </div>
                <h2 className="heading-font text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We Can Help Foundation was founded by <strong>Mr. Tamilarasan M</strong> with the
                  mission of improving the socio-economic conditions of urban poor families living
                  in Perumbakkam.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The foundation focuses on empowering communities through education, skill
                  development, and awareness initiatives. We believe that every individual deserves
                  access to quality education, healthcare, and opportunities for growth.
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-md">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="heading-font font-semibold text-gray-900 mb-2">Founder</h3>
                      <p className="text-gray-600">Tamilarasan M - Managing Trustee</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-md">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="heading-font font-semibold text-gray-900 mb-2">
                        Established
                      </h3>
                      <p className="text-gray-600">2024</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-md">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <h3 className="heading-font font-semibold text-gray-900 mb-2">
                        Registration
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Reg. No: TN/94/2024 | CSR: CSR00074672
                        <br />
                        PAN: AAATW7805M | Registered Under: Indian Trust Act
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Objectives & Beliefs */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Objectives */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-3xl shadow-lg"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="heading-font text-3xl font-bold text-gray-900 mb-6">
                Our Objectives
              </h2>
              <ul className="space-y-4">
                {objectives.map((objective, index) => (
                  <motion.li
                    key={objective}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{objective}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Beliefs */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-3xl shadow-lg"
            >
              <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h2 className="heading-font text-3xl font-bold text-gray-900 mb-6">Our Beliefs</h2>
              <ul className="space-y-4">
                {beliefs.map((belief, index) => (
                  <motion.li
                    key={belief}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{belief}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our History
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              A journey of compassion and community service
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 via-green-600 to-blue-600"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 md:pr-12">
                    {index % 2 === 0 && (
                      <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <div className="text-blue-600 font-bold text-xl mb-2 heading-font">
                          {item.year}
                        </div>
                        <h3 className="heading-font text-xl font-semibold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    )}
                  </div>

                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-full items-center justify-center shadow-lg z-10">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>

                  <div className="flex-1 md:pl-12">
                    {index % 2 !== 0 && (
                      <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <div className="text-green-600 font-bold text-xl mb-2 heading-font">
                          {item.year}
                        </div>
                        <h3 className="heading-font text-xl font-semibold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Focus Areas
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Programs and initiatives that drive positive change
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${area.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <area.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="heading-font text-lg font-semibold text-gray-900">
                  {area.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
