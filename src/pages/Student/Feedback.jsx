import React from 'react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { StarRating } from '../../components/UI/StarRating';
import { MessageSquare } from 'lucide-react';

export const Feedback = () => {
    const { reviews, projects } = useData();

    // Get reviews for my projects (assuming user ID 101)
    const myProjectIds = projects.filter(p => p.studentId === 101).map(p => p.id);
    const myFeedback = reviews.filter(r => myProjectIds.includes(r.projectId));

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">My Feedback</h1>

            <div className="grid gap-4">
                {myFeedback.map(review => {
                    const project = projects.find(p => p.id === review.projectId);
                    return (
                        <Card key={review.id} className="space-y-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-medium text-gray-900">Project: {project?.title}</h3>
                                    <p className="text-sm text-gray-500">Reviewed by {review.reviewerName}</p>
                                </div>
                                <span className="text-xs text-gray-400">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <StarRating rating={review.rating} readOnly />
                                <span className="text-sm font-medium text-gray-700">({review.rating}/5)</span>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg flex gap-3">
                                <MessageSquare className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                                <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
                            </div>
                        </Card>
                    );
                })}

                {myFeedback.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No feedback received yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
