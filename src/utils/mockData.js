export const USERS = [
    {
        id: 'u1',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100'
    },
    {
        id: 'u2',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'photographer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100'
    },
    {
        id: 'u3',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'photographer',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
    }
];

export const PHOTOS = [
    {
        id: 'p1',
        title: 'Mountain Sunset',
        description: 'A beautiful sunset over the mountains.',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
        photographerId: 'u2',
        photographerName: 'John Doe',
        status: 'approved',
        tags: ['nature', 'sunset', 'mountains'],
        createdAt: '2023-01-01',
        category: 'Nature',
        likes: 45,
        comments: [
            { id: 'c1', userId: 'u3', userName: 'Jane Smith', text: 'Amazing shot!', createdAt: '2023-01-02' }
        ]
    },
    {
        id: 'p2',
        title: 'Urban Jungle',
        description: 'City lights at night.',
        url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800',
        photographerId: 'u2',
        photographerName: 'John Doe',
        status: 'pending',
        tags: ['city', 'night', 'urban'],
        createdAt: '2023-01-02',
        category: 'City',
        likes: 12,
        comments: []
    },
    {
        id: 'p3',
        title: 'Ocean Breeze',
        description: 'Calm waves hitting the shore.',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
        photographerId: 'u3',
        photographerName: 'Jane Smith',
        status: 'approved',
        tags: ['ocean', 'beach', 'summer'],
        createdAt: '2023-01-03',
        category: 'Nature',
        likes: 89,
        comments: []
    },
    {
        id: 'p4',
        title: 'Rejected Shot',
        description: 'Blurry photo test.',
        url: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=800',
        photographerId: 'u3',
        photographerName: 'Jane Smith',
        status: 'rejected',
        tags: ['test'],
        createdAt: '2023-01-04',
        category: 'Abstract',
        likes: 3,
        comments: []
    }
];
