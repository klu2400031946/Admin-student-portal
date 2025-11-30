import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../UI/Toast';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';
import { Upload, CheckCircle } from 'lucide-react';

export const SubmissionForm = ({ assignmentId }) => {
    const { submitAssignment, submissions } = useData();
    const { addToast } = useToast();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    // Check if already submitted (assuming user ID 101)
    const existingSubmission = submissions.find(s => s.assignmentId === assignmentId && s.studentId === 101);

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setTimeout(() => {
            submitAssignment({
                assignmentId,
                studentId: 101,
                studentName: "Current User",
                fileName: file.name,
                fileSize: (file.size / 1024).toFixed(2) + ' KB'
            });
            setLoading(false);
            addToast('Assignment submitted successfully!', 'success');
        }, 1000);
    };

    if (existingSubmission) {
        return (
            <div className="mt-4 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <div>
                    <p className="font-medium">Submitted</p>
                    <p className="text-sm">File: {existingSubmission.fileName} • {new Date(existingSubmission.submittedAt).toLocaleString()}</p>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors">
                <input
                    type="file"
                    id={`file-${assignmentId}`}
                    className="hidden"
                    onChange={handleFileChange}
                />
                <label htmlFor={`file-${assignmentId}`} className="cursor-pointer flex flex-col items-center">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600">
                        {file ? file.name : "Click to upload assignment"}
                    </span>
                </label>
            </div>
            {file && (
                <Button type="submit" disabled={loading} className="w-full">
                    {loading ? 'Uploading...' : 'Submit Assignment'}
                </Button>
            )}
        </form>
    );
};
