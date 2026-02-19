import { NextResponse } from 'next/server';
import { greet } from '@revans/utils';

export async function GET() {
    return NextResponse.json({
        message: greet('API Consumer'),
        timestamp: new Date().toISOString(),
        status: 'online',
        version: '1.0.0'
    });
}
