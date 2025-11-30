import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Check, X, ExternalLink } from 'lucide-react';

export const AdminManagement = () => {
    const { projects, updateProjectStatus } = useData();

    const handleApprove = (id) => {
        if (window.confirm('Approve this project?')) {
            updateProjectStatus(id, 'approved');
        }
    };

    const handleReject = (id) => {
        if (window.confirm('Reject this project?')) {
            updateProjectStatus(id, 'rejected');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Manage Submissions</h1>

            <div className="grid gap-4">
                {projects.map(project => (
                    <Card key={project.id} className="space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                                <p className="text-sm text-gray-500">Student: {project.studentName}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === 'approved' ? 'bg-green-100 text-green-700' :
                                    project.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                        'bg-yellow-100 text-yellow-700'
                                }`}>
                                {project.status.toUpperCase()}
                            </span>
                        </div>

                        <p className="text-gray-700">{project.description}</p>

                        <div className="flex items-center gap-2 text-sm text-blue-600">
                            <ExternalLink className="w-4 h-4" />
                            <a href={project.fileUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                View Project Files
                            </a>
                        </div>

                        {project.status === 'submitted' && (
                            <div className="flex gap-3 pt-4 border-t">
                                <Button
                                    onClick={() => handleApprove(project.id)}
                                    className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                                >
                                    <Check className="w-4 h-4" /> Approve
                                </Button>
                                <Button
                                    onClick={() => handleReject(project.id)}
                                    className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                                >
                                    <X className="w-4 h-4" /> Reject
                                </Button>
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
};
