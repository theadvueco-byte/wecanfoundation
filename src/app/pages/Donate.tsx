import { motion } from 'motion/react';
import { Building, Gift, Users, CreditCard, Heart, Copy, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';

const supportWays = [
  {
    icon: Building,
    title: 'CSR Funding',
    description: 'Corporate partnerships for sustainable community development',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Gift,
    title: 'In-kind Donations',
    description: 'Books, laptops, school supplies, sewing machines, and more',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Users,
    title: 'Volunteer Participation',
    description: 'Share your time and skills through mentoring and teaching',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: CreditCard,
    title: 'Monthly Donations',
    description: 'Regular contributions to sustain our programs',
    color: 'from-yellow-500 to-yellow-600',
  },
];

const bankDetails = [
  { label: 'Bank Name', value: 'ICICI Bank Chennai One IT Park' },
  { label: 'Account Name', value: 'We Can Help Foundation' },
  { label: 'Account Number', value: '4286010000189' },
  { label: 'IFSC Code', value: 'ICIC0004286' },
];

export function Donate() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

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
              Support Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Cause
              </span>
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Your support enables us to provide education, food assistance, and social programs
              for underprivileged communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How You Can Help */}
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
              How You Can Help
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Multiple ways to contribute to our mission
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {supportWays.map((way, index) => (
              <motion.div
                key={way.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all group border border-gray-100"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${way.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <way.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-font text-2xl font-semibold text-gray-900 mb-3">
                  {way.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{way.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bank Details Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Donation Details
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Direct bank transfers help us maximize the impact of your contribution.
              </p>

              <div className="bg-white p-8 rounded-3xl shadow-xl">
                <div className="space-y-6">
                  {bankDetails.map((detail, index) => (
                    <motion.div
                      key={detail.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="border-b border-gray-200 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <div className="text-sm text-gray-600 mb-1">{detail.label}</div>
                          <div className="heading-font text-lg font-semibold text-gray-900">
                            {detail.value}
                          </div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(detail.value, detail.label)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                          title="Copy to clipboard"
                        >
                          {copiedField === detail.label ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <Copy className="w-5 h-5 text-gray-600" />
                          )}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-xl">
                  <p className="text-sm text-blue-900">
                    <strong>Note:</strong> After making a donation, please send the transaction
                    details to our WhatsApp or email for acknowledgment.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* QR Code Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-white p-8 rounded-3xl shadow-xl">
                <div className="text-center mb-6">
                  <h3 className="heading-font text-2xl font-bold text-gray-900 mb-2">
                    Scan to Donate
                  </h3>
                  <p className="text-gray-600">Use any UPI app to make instant donations</p>
                </div>

                <div className="aspect-square bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center p-8">
                  <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                    <ImageWithFallback
                      src="/imgs/donateqr.jpeg"  alt="QR Code for donations"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" fill="white" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm text-gray-600">Trusted by</div>
                      <div className="heading-font font-semibold text-gray-900">200+ Donors</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-600 to-green-600 rounded-3xl shadow-2xl p-8 md:p-12 text-center text-white"
          >
            <h2 className="heading-font text-3xl md:text-4xl font-bold mb-4">
              Every Contribution Counts
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Your generous donation helps us continue our work in education, healthcare, and
              community development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100 shadow-xl"
              >
                <a href="https://wa.me/919688408777" target="_blank" rel="noopener noreferrer">
                  Contact Us on WhatsApp
                </a>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-100">Transparent</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">200+</div>
                <div className="text-blue-100">Families Helped</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2024</div>
                <div className="text-blue-100">Registered NGO</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
