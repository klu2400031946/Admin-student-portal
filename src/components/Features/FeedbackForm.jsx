import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';

export const FeedbackForm = ({ submissionId, onCancel }) => {
    const { addReview } = useData(); // Reusing addReview for feedback, or we can create a separate method
    const [grade, setGrade] = useState('');
    const [feedback, setFeedback] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // For now, we'll store feedback as a special type of review or just update the submission
        // Let's assume we update the submission object in a real app, but here we'll use a local storage approach or similar
        // For simplicity in this "no backend" setup, let's just alert
        alert(`Grade: ${grade}, Feedback: ${feedback} submitted!`);
        onCancel();
    };

    return (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-3">Grade Submission</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Grade (0-100)"
                    type="number"
                    min="0"
                    max="100"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    required
                />
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Feedback</label>
                    <textarea
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        required
                        placeholder="Enter feedback for the student..."
                    />
                </div>
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
                    <Button type="submit">Submit Grade</Button>
                </div>
            </form>
        </div>
    );
};
