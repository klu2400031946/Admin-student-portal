import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Upload, MessageSquare, Users, FileText, Settings } from 'lucide-react';
import { clsx } from 'clsx';

export const Sidebar = ({ isOpen, closeSidebar }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) return null;

    const studentLinks = [
        { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
        { name: 'Assignments', path: '/student/assignments', icon: FileText },
        { name: 'Submit Project', path: '/student/submit', icon: Upload },
        { name: 'Peer Reviews', path: '/student/reviews', icon: Users },
        { name: 'My Feedback', path: '/student/feedback', icon: MessageSquare },
    ];

    const teacherLinks = [
        { name: 'Dashboard', path: '/teacher/dashboard', icon: LayoutDashboard },
        { name: 'Manage Assignments', path: '/teacher/assignments', icon: FileText },
        { name: 'Analytics', path: '/teacher/analytics', icon: Settings },
    ];

    const links = user.role === 'teacher' ? teacherLinks : studentLinks;

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 lg:hidden"
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <aside className={clsx(
                "fixed lg:static inset-y-0 left-0 z-20 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:transform-none",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-4 space-y-1">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => window.innerWidth < 1024 && closeSidebar()}
                                className={clsx(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-blue-50 text-blue-700"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <Icon className="w-5 h-5" />
                                {link.name}
                            </Link>
                        );
                    })}
                </div>
            </aside>
        </>
    );
};
