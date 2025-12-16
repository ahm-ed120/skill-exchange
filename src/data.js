// Dummy data for Skill Exchange Platform

export const currentUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    skillsOffered: [
        { id: 1, name: "Python Programming", category: "Programming", level: "Expert" },
        { id: 2, name: "Data Analysis", category: "Data Science", level: "Advanced" },
        { id: 3, name: "Machine Learning", category: "AI/ML", level: "Intermediate" }
    ],
    skillsWanted: [
        { id: 1, name: "Graphic Design", category: "Design", level: "Beginner" },
        { id: 2, name: "UI/UX Design", category: "Design", level: "Intermediate" },
        { id: 3, name: "Photography", category: "Creative", level: "Beginner" }
    ],
    rating: 4.8,
    totalReviews: 24,
    completedExchanges: 18,
    joined: "2024-03-15"
};

export const users = [
    {
        id: 2,
        name: "Michael Chen",
        email: "michael.chen@example.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
        skillsOffered: [
            { id: 1, name: "Graphic Design", category: "Design", level: "Expert" },
            { id: 2, name: "Adobe Illustrator", category: "Design", level: "Advanced" },
            { id: 3, name: "Branding", category: "Design", level: "Advanced" }
        ],
        skillsWanted: [
            { id: 1, name: "Python Programming", category: "Programming", level: "Intermediate" },
            { id: 2, name: "Web Development", category: "Programming", level: "Beginner" }
        ],
        rating: 4.9,
        totalReviews: 31,
        matchPercentage: 95,
        online: true
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        email: "emily.rodriguez@example.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
        skillsOffered: [
            { id: 1, name: "Photography", category: "Creative", level: "Expert" },
            { id: 2, name: "Photo Editing", category: "Creative", level: "Advanced" },
            { id: 3, name: "Videography", category: "Creative", level: "Intermediate" }
        ],
        skillsWanted: [
            { id: 1, name: "Python Programming", category: "Programming", level: "Beginner" },
            { id: 2, name: "Marketing", category: "Business", level: "Intermediate" }
        ],
        rating: 4.7,
        totalReviews: 19,
        matchPercentage: 88,
        online: false
    },
    {
        id: 4,
        name: "David Kim",
        email: "david.kim@example.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        skillsOffered: [
            { id: 1, name: "UI/UX Design", category: "Design", level: "Expert" },
            { id: 2, name: "Figma", category: "Design", level: "Expert" },
            { id: 3, name: "User Research", category: "Design", level: "Advanced" }
        ],
        skillsWanted: [
            { id: 1, name: "React Development", category: "Programming", level: "Intermediate" },
            { id: 2, name: "Data Visualization", category: "Data Science", level: "Beginner" }
        ],
        rating: 5.0,
        totalReviews: 42,
        matchPercentage: 92,
        online: true
    },
    {
        id: 5,
        name: "Jessica Taylor",
        email: "jessica.taylor@example.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
        skillsOffered: [
            { id: 1, name: "Content Writing", category: "Writing", level: "Expert" },
            { id: 2, name: "Copywriting", category: "Writing", level: "Advanced" },
            { id: 3, name: "SEO", category: "Marketing", level: "Intermediate" }
        ],
        skillsWanted: [
            { id: 1, name: "Graphic Design", category: "Design", level: "Beginner" },
            { id: 2, name: "Social Media Marketing", category: "Marketing", level: "Intermediate" }
        ],
        rating: 4.6,
        totalReviews: 15,
        matchPercentage: 75,
        online: false
    },
    {
        id: 6,
        name: "Alex Patel",
        email: "alex.patel@example.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        skillsOffered: [
            { id: 1, name: "Web Development", category: "Programming", level: "Expert" },
            { id: 2, name: "JavaScript", category: "Programming", level: "Expert" },
            { id: 3, name: "React", category: "Programming", level: "Advanced" }
        ],
        skillsWanted: [
            { id: 1, name: "Mobile Development", category: "Programming", level: "Intermediate" },
            { id: 2, name: "Cloud Architecture", category: "DevOps", level: "Advanced" }
        ],
        rating: 4.9,
        totalReviews: 28,
        matchPercentage: 82,
        online: true
    }
];

export const conversations = [
    {
        id: 1,
        user: users[0],
        lastMessage: "That sounds great! When would you like to start?",
        timestamp: "2024-12-16T14:30:00",
        unread: 2,
        messages: [
            { id: 1, senderId: 1, text: "Hi Michael! I saw we're a great match. I'd love to learn graphic design from you!", timestamp: "2024-12-16T14:00:00" },
            { id: 2, senderId: 2, text: "Hi Sarah! Absolutely, I'd be happy to teach you. And I'm really interested in learning Python!", timestamp: "2024-12-16T14:15:00" },
            { id: 3, senderId: 1, text: "Perfect! How about we start with 2 sessions per week?", timestamp: "2024-12-16T14:20:00" },
            { id: 4, senderId: 2, text: "That sounds great! When would you like to start?", timestamp: "2024-12-16T14:30:00" }
        ]
    },
    {
        id: 2,
        user: users[2],
        lastMessage: "Sure, I can help you with that!",
        timestamp: "2024-12-16T10:15:00",
        unread: 0,
        messages: [
            { id: 1, senderId: 1, text: "Hi David! Your UX portfolio is amazing!", timestamp: "2024-12-16T09:00:00" },
            { id: 2, senderId: 4, text: "Thank you! I'd love to discuss a skill exchange with you.", timestamp: "2024-12-16T09:30:00" },
            { id: 3, senderId: 1, text: "I'm working on a data visualization project and need some UX guidance.", timestamp: "2024-12-16T10:00:00" },
            { id: 4, senderId: 4, text: "Sure, I can help you with that!", timestamp: "2024-12-16T10:15:00" }
        ]
    },
    {
        id: 3,
        user: users[1],
        lastMessage: "I'm free next Tuesday evening!",
        timestamp: "2024-12-15T16:45:00",
        unread: 0,
        messages: [
            { id: 1, senderId: 1, text: "Hey Emily! Love your photography work!", timestamp: "2024-12-15T15:00:00" },
            { id: 2, senderId: 3, text: "Thanks Sarah! Are you interested in learning photography?", timestamp: "2024-12-15T16:00:00" },
            { id: 3, senderId: 1, text: "Yes! And I can teach you Python in exchange.", timestamp: "2024-12-15T16:30:00" },
            { id: 4, senderId: 3, text: "I'm free next Tuesday evening!", timestamp: "2024-12-15T16:45:00" }
        ]
    }
];

export const reviews = [
    {
        id: 1,
        reviewer: users[0],
        rating: 5,
        comment: "Sarah is an excellent Python teacher! Very patient and explains concepts clearly. Highly recommended!",
        skillExchanged: "Python Programming",
        date: "2024-12-10",
        type: "received"
    },
    {
        id: 2,
        reviewer: users[2],
        rating: 5,
        comment: "Amazing experience! Sarah made data analysis so easy to understand. Can't wait for our next session!",
        skillExchanged: "Data Analysis",
        date: "2024-12-05",
        type: "received"
    },
    {
        id: 3,
        reviewer: users[4],
        rating: 4,
        comment: "Great teacher, very knowledgeable. Sometimes the pace was a bit fast but overall excellent!",
        skillExchanged: "Machine Learning",
        date: "2024-11-28",
        type: "received"
    },
    {
        id: 4,
        reviewer: users[0],
        rating: 5,
        comment: "Michael is a fantastic graphic designer! Learned so much about design principles in just a few sessions.",
        skillExchanged: "Graphic Design",
        date: "2024-12-08",
        type: "given",
        reviewedUser: users[0]
    },
    {
        id: 5,
        reviewer: users[1],
        rating: 5,
        comment: "Emily's photography tips transformed my skills! Very professional and creative teacher.",
        skillExchanged: "Photography",
        date: "2024-11-20",
        type: "given",
        reviewedUser: users[1]
    }
];

export const skillCategories = [
    "All",
    "Programming",
    "Design",
    "Creative",
    "Writing",
    "Marketing",
    "Business",
    "Data Science",
    "AI/ML",
    "DevOps"
];

export const notifications = [
    { id: 1, text: "Michael Chen sent you a message", time: "5m ago", read: false },
    { id: 2, text: "New match found: David Kim (92% match)", time: "1h ago", read: false },
    { id: 3, text: "Emily Rodriguez reviewed your session", time: "3h ago", read: true },
    { id: 4, text: "You have a scheduled session tomorrow at 3 PM", time: "1d ago", read: true }
];

export const dashboardStats = {
    totalMatches: 24,
    activeExchanges: 5,
    completedSessions: 18,
    averageRating: 4.8
};
