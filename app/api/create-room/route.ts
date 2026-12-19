import { createSignedRoomName } from '@/lib/room-signature';
import { NextResponse } from 'next/server';

// Behind the password (see middleware.ts). Returns a new signed room name.
export async function POST() {
  return NextResponse.json({ roomName: createSignedRoomName() });
}

export const dynamic = 'force-dynamic';
