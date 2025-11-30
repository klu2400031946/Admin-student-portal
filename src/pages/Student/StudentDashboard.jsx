import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { FileText, MessageSquare, Clock, CheckCircle } from 'lucide-react';

export const StudentDashboard = () => {
    const { projects, reviews } = useData();

    // Mock data for dashboard stats
    const myProjects = projects.filter(p => p.studentId === 101); // Assuming current user is 101
    const myReviews = reviews.filter(r => r.reviewerId === 101);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
                <Link to="/student/submit">
                    <Button>Submit New Project</Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <FileText className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Projects Submitted</p>
                        <p className="text-2xl font-bold">{myProjects.length}</p>
                    </div>
                </Card>

                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Reviews Given</p>
                        <p className="text-2xl font-bold">{myReviews.length}</p>
                    </div>
                </Card>

                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Pending Reviews</p>
                        <p className="text-2xl font-bold">2</p>
                    </div>
                </Card>
            </div>

            {/* Recent Activity / Projects */}
            <h2 className="text-lg font-semibold text-gray-900 mt-8">My Projects</h2>
            <div className="grid gap-4">
                {myProjects.map(project => (
                    <Card key={project.id} className="flex justify-between items-center">
                        <div>
                            <h3 className="font-medium text-gray-900">{project.title}</h3>
                            <p className="text-sm text-gray-500">{project.description}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === 'approved' ? 'bg-green-100 text-green-700' :
                                    project.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                        'bg-yellow-100 text-yellow-700'
                                }`}>
                                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                            </span>
                            <Link to={`/student/feedback`}>
                                <Button variant="outline" className="text-sm py-1">View Feedback</Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
