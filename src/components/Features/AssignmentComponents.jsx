import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../UI/Toast';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';
import { Trash2, Calendar } from 'lucide-react';

export const AssignmentForm = () => {
    const { createAssignment } = useData();
    const { addToast } = useToast();
    const [formData, setFormData] = useState({ title: '', description: '', dueDate: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        createAssignment(formData);
        setFormData({ title: '', description: '', dueDate: '' });
        addToast('Assignment created successfully!', 'success');
    };

    return (
        <Card className="mb-8">
            <h2 className="text-xl font-bold mb-4">Create New Assignment</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                />
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                    />
                </div>
                <Input
                    label="Due Date"
                    type="datetime-local"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    required
                />
                <Button type="submit">Create Assignment</Button>
            </form>
        </Card>
    );
};

export const AssignmentList = ({ role }) => {
    const { assignments, deleteAssignment } = useData();

    if (assignments.length === 0) {
        return <p className="text-gray-500 text-center py-8">No assignments created yet.</p>;
    }

    return (
        <div className="grid gap-4">
            {assignments.map((assignment) => (
                <Card key={assignment.id} className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg">{assignment.title}</h3>
                        <p className="text-gray-600 mb-2">{assignment.description}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span>Due: {new Date(assignment.dueDate).toLocaleString()}</span>
                        </div>
                    </div>
                    {role === 'teacher' && (
                        <Button
                            variant="danger"
                            onClick={() => {
                                if (window.confirm('Delete this assignment?')) deleteAssignment(assignment.id);
                            }}
                            className="p-2"
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    )}
                </Card>
            ))}
        </div>
    );
};
