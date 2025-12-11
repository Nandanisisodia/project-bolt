import React from 'react';
import { BookOpen, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold">BookBazaar</span>
            </div>
            <p className="text-gray-300 mb-6">
              India's largest platform for buying and selling used books. Save money, save trees, and spread knowledge.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 relative pb-2">
              Quick Links
              <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-orange-500"></div>
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Browse Books</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Sell Books</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 relative pb-2">
              Categories
              <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-orange-500"></div>
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Fiction</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Non-Fiction</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Textbooks</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Children's Books</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Business & Finance</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 relative pb-2">
              Contact Us
              <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-orange-500"></div>
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="text-gray-300">Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-orange-500" />
                <span className="text-gray-300">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-orange-500" />
                <span className="text-gray-300">support@bookbazaar.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-400">
            &copy; 2025 BookBazaar India. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};