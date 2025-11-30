import React from 'react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Users, FileCheck, AlertCircle } from 'lucide-react';
import { AssignmentForm, AssignmentList } from '../../components/Features/AssignmentComponents';
import { FeedbackForm } from '../../components/Features/FeedbackForm';

export const TeacherDashboard = () => {
    const { projects, reviews, assignments } = useData();
    const [selectedSubmission, setSelectedSubmission] = React.useState(null);

    const pendingProjects = projects.filter(p => p.status === 'submitted');
    const approvedProjects = projects.filter(p => p.status === 'approved');

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Pending Approvals</p>
                        <p className="text-2xl font-bold">{pendingProjects.length}</p>
                    </div>
                </Card>

                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        <FileCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Approved Projects</p>
                        <p className="text-2xl font-bold">{approvedProjects.length}</p>
                    </div>
                </Card>

                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Total Reviews</p>
                        <p className="text-2xl font-bold">{reviews.length}</p>
                    </div>
                </Card>

                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <FileCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Active Assignments</p>
                        <p className="text-2xl font-bold">{assignments.length}</p>
                    </div>
                </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Assignment Management</h2>
                    <AssignmentForm />
                    <div className="mt-8">
                        <h3 className="text-md font-semibold text-gray-700 mb-4">Active Assignments</h3>
                        <AssignmentList role="teacher" />
                    </div>
                </div>

                <div>
                    {/* Pending Submissions */}
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Project Submissions</h2>
                    <div className="grid gap-4">
                        {pendingProjects.map(project => (
                            <Card key={project.id}>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{project.title}</h3>
                                        <p className="text-sm text-gray-500">Submitted by {project.studentName}</p>
                                        <p className="text-xs text-gray-400 mt-1">{new Date(project.submittedAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" className="text-sm" onClick={() => setSelectedSubmission(project.id)}>
                                            {selectedSubmission === project.id ? 'Close' : 'Grade'}
                                        </Button>
                                    </div>
                                </div>
                                {selectedSubmission === project.id && (
                                    <FeedbackForm submissionId={project.id} onCancel={() => setSelectedSubmission(null)} />
                                )}
                            </Card>
                        ))}
                        {pendingProjects.length === 0 && (
                            <p className="text-gray-500">No pending submissions.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
