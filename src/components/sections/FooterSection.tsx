import React from 'react';

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 text-sm text-gray-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0">
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-2">
              <img src="/src/assets/Logo.svg" alt="Monks Pay Logo" className="h-6 w-auto" />
              <span className="text-lg font-semibold text-primary-600 font-sans">Monks Pay</span>
            </div>
            <p className="text-gray-500 font-sans">
              Monks Pay facilitates seamless, fast, and secure transactions for freelancers and businesses globally.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-800 font-sans">Short links</h4>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-primary-600">Features</a></li>
                <li><a href="#" className="hover:text-primary-600">Pricing</a></li>
                <li><a href="#" className="hover:text-primary-600">Security</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-800 font-sans">Other pages</h4>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-primary-600">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-primary-600">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Monks Pay. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary-600">Get the App</a>
            <a href="#" className="hover:text-primary-600">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
