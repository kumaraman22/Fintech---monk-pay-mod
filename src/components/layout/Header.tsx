import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

// Updated navigation items to match fintech website structure
const navItems = [
  {
    label: "Products",
    href: "#products",
    hasDropdown: true,
    dropdownItems: [
      { label: "Payment Gateway", href: "#payment-gateway" },
      { label: "Digital Wallet", href: "#digital-wallet" },
      { label: "Business Solutions", href: "#business" },
      { label: "API Integration", href: "#api" },
    ],
  },
  { label: "Pricing", href: "#pricing" },
  {
    label: "Developers",
    href: "#developers",
    hasDropdown: true,
    dropdownItems: [
      { label: "Documentation", href: "#docs" },
      { label: "API Reference", href: "#api-reference" },
      { label: "SDKs", href: "#sdks" },
      { label: "Webhooks", href: "#webhooks" },
    ],
  },
  { label: "Security", href: "#security" },
  { label: "Support", href: "#support" },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleDropdown = (label: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
          : "bg-white/80 backdrop-blur-sm border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {/* Logo placeholder - you can replace with your actual logo */}
              <div className="flex items-center gap-2">
                <img
                  src="/src/assets/Logo.svg"
                  alt="Monks Pay Logo"
                  className="h-8 w-auto"
                />
                <span className="font-sans text-xl font-bold text-primary-600">
                  Monks Pay
                </span>
              </div>
              
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <button
                    onClick={(e) => toggleDropdown(item.label, e)}
                    className="font-sans flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="font-sans text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    {item.label}
                  </a>
                )}

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                    {item.dropdownItems?.map((dropdownItem) => (
                      <a
                        key={dropdownItem.label}
                        href={dropdownItem.href}
                        className="font-sans block px-4 py-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {dropdownItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className=" hidden lg:flex items-center gap-4">
            <button className="font-sans  text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Sign In
            </button>
            <button className=" font-sans bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md">
            <div className="px-4 py-6 space-y-4">
              <nav className="space-y-4">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.hasDropdown ? (
                      <div>
                        <button
                          onClick={(e) => toggleDropdown(item.label, e)}
                          className="font-sans flex items-center justify-between w-full text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              activeDropdown === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {activeDropdown === item.label && (
                          <div className="mt-2 ml-4 space-y-2">
                            {item.dropdownItems?.map((dropdownItem) => (
                              <a
                                key={dropdownItem.label}
                                href={dropdownItem.href}
                                className="font-sans block text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 py-2"
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setIsOpen(false);
                                }}
                              >
                                {dropdownItem.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        className="font-sans block text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA Buttons */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <button
                  className=" font-sans  w-full text-center text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </button>
                <button
                  className="font-sans  w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded font-medium hover:shadow-lg transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
