import { createContext, useContext, useState, useEffect } from 'react';
import { mockProjects, mockReviews } from '../services/mockApi';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [projects, setProjects] = useState(mockProjects);
    const [reviews, setReviews] = useState(mockReviews);
    const [assignments, setAssignments] = useState(() => {
        const saved = localStorage.getItem('assignments');
        return saved ? JSON.parse(saved) : [];
    });
    const [submissions, setSubmissions] = useState(() => {
        const saved = localStorage.getItem('submissions');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('assignments', JSON.stringify(assignments));
    }, [assignments]);

    useEffect(() => {
        localStorage.setItem('submissions', JSON.stringify(submissions));
    }, [submissions]);

    const addProject = (project) => {
        setProjects((prev) => [...prev, { ...project, id: Date.now(), status: 'submitted' }]);
    };

    const addReview = (review) => {
        setReviews((prev) => [...prev, { ...review, id: Date.now() }]);
    };

    const updateProjectStatus = (projectId, status) => {
        setProjects((prev) => prev.map(p => p.id === projectId ? { ...p, status } : p));
    };

    // Assignment Methods
    const createAssignment = (assignment) => {
        setAssignments(prev => [...prev, { ...assignment, id: Date.now(), createdAt: new Date().toISOString() }]);
    };

    const deleteAssignment = (id) => {
        setAssignments(prev => prev.filter(a => a.id !== id));
    };

    const submitAssignment = (submission) => {
        setSubmissions(prev => [...prev, { ...submission, id: Date.now(), submittedAt: new Date().toISOString() }]);
    };

    const value = {
        projects,
        reviews,
        assignments,
        submissions,
        addProject,
        addReview,
        updateProjectStatus,
        createAssignment,
        deleteAssignment,
        submitAssignment
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
