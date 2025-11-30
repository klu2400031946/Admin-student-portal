import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/UI/Card';
import { User, Mail, Shield } from 'lucide-react';

export const Profile = () => {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>

            <Card className="space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <User className="w-10 h-10" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                        <p className="text-gray-500 capitalize">{user.role}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-gray-700">
                        <Mail className="w-5 h-5 text-gray-400" />
                        <span>{user.email}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                        <Shield className="w-5 h-5 text-gray-400" />
                        <span className="capitalize">Role: {user.role}</span>
                    </div>
                </div>
            </Card>
        </div>
    );
};
