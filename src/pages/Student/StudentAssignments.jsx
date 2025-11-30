import React from 'react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { SubmissionForm } from '../../components/Features/SubmissionComponents';
import { Calendar } from 'lucide-react';

export const StudentAssignments = () => {
    const { assignments } = useData();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>

            {assignments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No assignments available.</p>
            ) : (
                <div className="grid gap-6">
                    {assignments.map(assignment => (
                        <Card key={assignment.id}>
                            <div className="mb-4">
                                <h2 className="text-xl font-bold text-gray-900">{assignment.title}</h2>
                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                    <Calendar className="w-4 h-4" />
                                    <span>Due: {new Date(assignment.dueDate).toLocaleString()}</span>
                                </div>
                            </div>

                            <p className="text-gray-700 mb-6">{assignment.description}</p>

                            <div className="border-t pt-4">
                                <h3 className="text-sm font-bold text-gray-900 mb-2">Your Submission</h3>
                                <SubmissionForm assignmentId={assignment.id} />
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
