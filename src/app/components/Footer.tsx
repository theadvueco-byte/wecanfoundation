import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <div className="heading-font text-lg font-semibold">We Can Help Foundation</div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Empowering underprivileged communities through education, awareness, and social support programs.
            </p>
            <div className="text-xs text-gray-400">
              <p>Reg. No: TN/94/2024</p>
              <p>CSR: CSR00074672</p>
              <p>PAN: AAATW7805M</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="heading-font text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-gray-300 hover:text-white transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="heading-font text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-blue-400" />
                <span className="text-gray-300">
                  Block No:18/58, TNUHDB Tenements, Perumbakkam, Chennai – 600131, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-green-400" />
                <a href="tel:+919688408777" className="text-gray-300 hover:text-white transition-colors">
                  +91 96884 08777
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-yellow-400" />
                <a
                  href="mailto:wecanhelpfoundation2024@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors break-all"
                >
                  wecanhelpfoundation2024@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Donate & Social */}
          <div>
            <h3 className="heading-font text-lg font-semibold mb-4">Support Us</h3>
            <p className="text-gray-300 text-sm mb-4">
              Your contribution helps us transform lives.
            </p>
            <Link
              to="/donate"
              className="inline-block bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-6 py-2.5 rounded-full transition-all shadow-lg hover:shadow-xl mb-6"
            >
              Donate Now
            </Link>

            <h4 className="heading-font text-sm font-semibold mb-3">Follow Us</h4>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919688408777"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} We Can Help Foundation. All rights reserved. | Founded by Tamilarasan M
          </p>
        </div>
      </div>
    </footer>
  );
}
