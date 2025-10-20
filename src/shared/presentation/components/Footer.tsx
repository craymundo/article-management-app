import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Article Manager</h3>
            <p className="text-gray-300 text-sm">
              A modern article management system built with React, Redux, and Lexical editor.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/articles" className="text-gray-300 hover:text-white transition-colors">
                  All Articles
                </a>
              </li>
              <li>
                <a href="/articles/categories" className="text-gray-300 hover:text-white transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="/login" className="text-gray-300 hover:text-white transition-colors">
                  Login
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Technology</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-blue-600 text-xs rounded">React</span>
              <span className="px-2 py-1 bg-purple-600 text-xs rounded">Redux</span>
              <span className="px-2 py-1 bg-green-600 text-xs rounded">TypeScript</span>
              <span className="px-2 py-1 bg-cyan-600 text-xs rounded">Tailwind</span>
              <span className="px-2 py-1 bg-yellow-600 text-xs rounded">Lexical</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Article Manager. Built with modern web technologies.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
