import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/UI/Button';
import { Users, BookOpen, MessageCircle } from 'lucide-react';

export const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                <div className="max-w-7xl mx-auto px-4 py-20 lg:py-32 text-center">
                    <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                        Collaborate, Review, Grow.
                    </h1>
                    <p className="text-xl lg:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        A platform for students to share projects, receive constructive peer feedback, and excel together.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/register">
                            <Button className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-3">
                                Get Started
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-3">
                                Login
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">Why use PeerReview?</h2>

                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                                <BookOpen className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Project Sharing</h3>
                            <p className="text-gray-600">Easily upload and showcase your academic projects to peers and instructors.</p>
                        </div>

                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-green-600">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Peer Collaboration</h3>
                            <p className="text-gray-600">Review other students' work and learn from diverse approaches and coding styles.</p>
                        </div>

                        <div className="text-center">
                            <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600">
                                <MessageCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Constructive Feedback</h3>
                            <p className="text-gray-600">Receive structured feedback and ratings to improve your skills and project quality.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 text-center">
                <p>&copy; 2023 PeerReview Platform. All rights reserved.</p>
            </footer>
        </div>
    );
};
