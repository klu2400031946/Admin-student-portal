export const mockProjects = [
    {
        id: 1,
        title: "AI Chatbot",
        studentId: 101,
        studentName: "Alice",
        description: "A chatbot using OpenAI API.",
        fileUrl: "#",
        status: "submitted", // submitted, approved, rejected
        submittedAt: "2023-10-25T10:00:00Z"
    },
    {
        id: 2,
        title: "E-commerce Website",
        studentId: 102,
        studentName: "Bob",
        description: "Full stack e-commerce app.",
        fileUrl: "#",
        status: "approved",
        submittedAt: "2023-10-26T14:30:00Z"
    }
];

export const mockReviews = [
    {
        id: 1,
        projectId: 1,
        reviewerId: 102,
        reviewerName: "Bob",
        rating: 4,
        comment: "Great work, but UI could be improved.",
        createdAt: "2023-10-27T09:15:00Z"
    }
];
