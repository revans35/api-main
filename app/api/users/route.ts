import { NextResponse } from 'next/server';
import { usersStore } from '@/lib/users';

export async function GET() {
    const users = usersStore.getAll();
    return NextResponse.json(users);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        if (!body.name || !body.email) {
            return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
        }
        const newUser = usersStore.create(body);
        return NextResponse.json(newUser, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }
}
