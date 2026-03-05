import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const galleryImages = [
  {
    id: 1,
    category: 'Education Programs',
       src:"/imgs/homeimg1.jpeg" ,alt: 'Education classes for children',
  },
  {
    id: 2,
    category: 'Free Tuition Classes',
       src:"/imgs/gallaryimg1.jpeg" , alt: 'Evening tuition program',
  },
  {
    id: 3,
    category: 'Community Development',
       src:"/imgs/gallaryimg2.jpeg" , alt: 'Community development activities',
  },
  {
    id: 4,
    category: 'Medical Camps',
     src:"/imgs/gallaryimg3.jpeg" ,
    alt: 'Free medical health camp',
  },
  {
    id: 5,
    category: 'Volunteer Activities',
       src:"/imgs/gallaryimg4.jpeg" , alt: 'Volunteer community service',
  },
  {
    id: 6,
    category: 'Awareness Programs',
       src:"/imgs/gallaryimg5.jpeg" ,alt: 'Women empowerment programs',
  },
  // {
  //   id: 7,
  //   category: 'Education Programs',
  //     src:"/imgs/homeimg2.jpeg" , alt: 'Helping families in need',
  // },
  // {
  //   id: 8,
  //   category: 'Awareness Programs',
  //      src:"/imgs/homeimg2.jpeg" , alt: 'Environmental green initiatives',
  // },
];

const categories = ['All', ...Array.from(new Set(galleryImages.map((img) => img.category)))];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages =
    selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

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
            className="text-center"
          >
            <h1 className="heading-font text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Activities & Community Work
              </span>
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Witness the impact of our programs through moments captured in action
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
    <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full heading-font transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl shadow-lg cursor-pointer aspect-square"
                  onClick={() => setSelectedImage(image.id)}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="text-xs font-semibold text-blue-300 mb-2 uppercase tracking-wide">
                        {image.category}
                      </div>
                      <p className="text-white text-sm">{image.alt}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

     {/* Video Section */}
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        Watch Our Impact
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        See how we're making a difference in our community
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
<div className="relative aspect-video rounded-3xl shadow-2xl overflow-hidden">
  <video
    className="w-full h-full object-cover"
    controls
  >
    <source src="/imgs/gallaryvid1.mp4" type="video/mp4" />
  </video>
</div>

      <p className="text-center text-gray-600 mt-6">
        Watch our NGO activities and community support programs.
      </p>

    </motion.div>

  </div>
</section>
      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryImages
                .filter((img) => img.id === selectedImage)
                .map((image) => (
                  <div key={image.id}>
                    <ImageWithFallback
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto rounded-2xl shadow-2xl"
                    />
                    <div className="mt-6 text-center">
                      <div className="text-sm text-blue-400 mb-2 uppercase tracking-wide">
                        {image.category}
                      </div>
                      <p className="text-white text-lg">{image.alt}</p>
                    </div>
                  </div>
                ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
