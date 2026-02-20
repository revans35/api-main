export interface User {
    id: string;
    name: string;
    email: string;
    createdAt: string;
}

// In-memory store (will reset on server restart)
let users: User[] = [];

export const usersStore = {
    getAll: () => users,
    getById: (id: string) => users.find(u => u.id === id),
    create: (user: Omit<User, 'id' | 'createdAt'>) => {
        const newUser: User = {
            ...user,
            id: Math.random().toString(36).substring(2, 9),
            createdAt: new Date().toISOString(),
        };
        users.push(newUser);
        return newUser;
    },
    delete: (id: string) => {
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            const deleted = users[index];
            users = users.filter(u => u.id !== id);
            return deleted;
        }
        return null;
    }
};
