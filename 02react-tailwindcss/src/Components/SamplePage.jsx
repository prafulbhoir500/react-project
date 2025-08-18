import { useState } from 'react';
import { FaRocket, FaBars, FaBolt, FaPaintBrush, FaMobileAlt, FaStar } from 'react-icons/fa';

const SamplePage = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <div className="bg-gray-50 text-gray-800">
            {/* Navigation */}
            <nav className="bg-white shadow-md sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center space-x-2">
                            <FaRocket className="text-indigo-600 text-2xl" />
                            <span className="font-bold text-xl">TailwindDemo</span>
                        </div>

                        <div className="hidden md:flex space-x-8">
                            <a href="#" className="hover:text-indigo-600 transition">Home</a>
                            <a href="#" className="hover:text-indigo-600 transition">Features</a>
                            <a href="#" className="hover:text-indigo-600 transition">Pricing</a>
                            <a href="#" className="hover:text-indigo-600 transition">Contact</a>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button className="hidden md:block px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                                Sign In
                            </button>
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                                Get Started
                            </button>

                            {/* Mobile menu button */}
                            <button className="md:hidden text-gray-600" onClick={toggleMobileMenu}>
                                <FaBars className="text-xl" />
                            </button>
                        </div>
                    </div>

                    {/* Mobile menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden pb-4">
                            <a href="#" className="block py-2 hover:text-indigo-600">Home</a>
                            <a href="#" className="block py-2 hover:text-indigo-600">Features</a>
                            <a href="#" className="block py-2 hover:text-indigo-600">Pricing</a>
                            <a href="#" className="block py-2 hover:text-indigo-600">Contact</a>
                            <button className="mt-2 w-full py-2 text-indigo-600 border border-indigo-600 rounded-lg">
                                Sign In
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Build Beautiful Websites Faster</h1>
                    <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
                        Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition">
                            Get Started
                        </button>
                        <button className="px-8 py-3 bg-transparent border-2 border-white rounded-lg hover:bg-white/10 transition">
                            View Documentation
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Everything you need to build modern websites without writing custom CSS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
                            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                                <FaBolt className="text-indigo-600 text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                            <p className="text-gray-600">
                                Optimized for performance with minimal CSS and no runtime overhead.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
                            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                                <FaPaintBrush className="text-indigo-600 text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Fully Customizable</h3>
                            <p className="text-gray-600">
                                Customize every aspect of your design without leaving your HTML.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
                            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                                <FaMobileAlt className="text-indigo-600 text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Mobile First</h3>
                            <p className="text-gray-600">
                                Responsive utilities make building mobile-friendly websites a breeze.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Users Say</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Join thousands of developers building amazing interfaces with Tailwind CSS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Testimonial 1 */}
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <div className="flex items-center mb-4">
                                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-12 h-12 rounded-full mr-4" />
                                <div>
                                    <h4 className="font-bold">Sarah Johnson</h4>
                                    <p className="text-gray-600 text-sm">Frontend Developer</p>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-600">
                                "Tailwind has completely transformed my workflow. I can build complex interfaces in record time."
                            </p>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <div className="flex items-center mb-4">
                                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-12 h-12 rounded-full mr-4" />
                                <div>
                                    <h4 className="font-bold">Michael Chen</h4>
                                    <p className="text-gray-600 text-sm">UI Designer</p>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-600">
                                "The utility-first approach gives me complete control over my designs without writing custom CSS."
                            </p>
                        </div>

                        {/* Testimonial 3 */}
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <div className="flex items-center mb-4">
                                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="User" className="w-12 h-12 rounded-full mr-4" />
                                <div>
                                    <h4 className="font-bold">Emma Rodriguez</h4>
                                    <p className="text-gray-600 text-sm">Full Stack Developer</p>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-600">
                                "I've tried many CSS frameworks, but Tailwind is the first that truly feels like it was built for developers."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-indigo-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Join over 2 million developers using Tailwind CSS to create beautiful interfaces
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition">
                            Start Building
                        </button>
                        <button className="px-8 py-3 bg-transparent border-2 border-white rounded-lg hover:bg-white/10 transition">
                            View on GitHub
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <FaRocket className="text-indigo-400 text-2xl" />
                                <span className="font-bold text-xl">TailwindDemo</span>
                            </div>
                            <p className="text-gray-400">
                                Building beautiful websites with utility-first CSS framework.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Product</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Features</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Pricing</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Templates</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Documentation</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Company</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-400 hover:text-white transition">About</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Blog</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Careers</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
                            <p className="text-gray-400 mb-4">
                                Subscribe to our newsletter for the latest updates.
                            </p>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="px-4 py-2 w-full rounded-l-lg text-gray-800 focus:outline-none"
                                />
                                <button className="bg-indigo-600 px-4 py-2 rounded-r-lg hover:bg-indigo-700 transition">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
                        <p>&copy; {new Date().getFullYear()} TailwindDemo. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default SamplePage;