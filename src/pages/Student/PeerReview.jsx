import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { StarRating } from '../../components/UI/StarRating';
import { ExternalLink } from 'lucide-react';

export const PeerReview = () => {
    const { projects, reviews, addReview } = useData();
    const [selectedProject, setSelectedProject] = useState(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    // Filter projects that are not my own (assuming user ID 101)
    const availableProjects = projects.filter(p => p.studentId !== 101);

    // Check if I already reviewed a project
    const hasReviewed = (projectId) => {
        return reviews.some(r => r.projectId === projectId && r.reviewerId === 101);
    };

    const handleSubmitReview = (e) => {
        e.preventDefault();
        if (selectedProject) {
            if (hasReviewed(selectedProject.id)) {
                alert('You have already reviewed this project.');
                return;
            }

            addReview({
                projectId: selectedProject.id,
                reviewerId: 101,
                reviewerName: "Current User",
                rating,
                comment,
                createdAt: new Date().toISOString()
            });
            setSelectedProject(null);
            setRating(0);
            setComment('');
            alert('Review submitted successfully!');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Peer Reviews</h1>

            {selectedProject ? (
                <Card>
                    <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2">Reviewing: {selectedProject.title}</h2>
                        <p className="text-gray-600 mb-4">{selectedProject.description}</p>
                        <a
                            href={selectedProject.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6"
                        >
                            View Project Files <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>

                    <form onSubmit={handleSubmitReview} className="space-y-6 border-t pt-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                            <StarRating rating={rating} setRating={setRating} />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Feedback</label>
                            <textarea
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                required
                                placeholder="Provide constructive feedback..."
                            />
                        </div>

                        <div className="flex gap-3">
                            <Button type="button" variant="secondary" onClick={() => setSelectedProject(null)}>Cancel</Button>
                            <Button type="submit">Submit Review</Button>
                        </div>
                    </form>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {availableProjects.map(project => {
                        const reviewed = hasReviewed(project.id);
                        return (
                            <Card key={project.id} className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-medium text-gray-900">{project.title}</h3>
                                    <p className="text-sm text-gray-500">by {project.studentName}</p>
                                </div>
                                {reviewed ? (
                                    <span className="text-green-600 text-sm font-medium px-4 py-2 bg-green-50 rounded-lg">Reviewed</span>
                                ) : (
                                    <Button onClick={() => setSelectedProject(project)}>Review</Button>
                                )}
                            </Card>
                        );
                    })}
                    {availableProjects.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No projects available for review.</p>
                    )}
                </div>
            )}
        </div>
    );
};
