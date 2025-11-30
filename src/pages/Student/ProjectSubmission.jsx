import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Input } from '../../components/UI/Input';
import { Upload } from 'lucide-react';

export const ProjectSubmission = () => {
    const navigate = useNavigate();
    const { addProject } = useData();
    const [formData, setFormData] = useState({ title: '', description: '', fileUrl: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API delay
        setTimeout(() => {
            addProject({
                ...formData,
                studentId: 101, // Mock ID
                studentName: "Current User"
            });
            setLoading(false);
            navigate('/student/dashboard');
        }, 1000);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Submit Project</h1>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Project Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        placeholder="e.g., AI Chatbot"
                    />

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                            placeholder="Describe your project..."
                        />
                    </div>

                    <Input
                        label="Project URL / GitHub Link"
                        type="url"
                        value={formData.fileUrl}
                        onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                        required
                        placeholder="https://github.com/username/repo"
                    />

                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Click to upload project files (Optional)</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, ZIP, or Images</p>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Submitting...' : 'Submit Project'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};
