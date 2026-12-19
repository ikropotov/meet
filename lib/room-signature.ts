import { createHmac, randomBytes, timingSafeEqual } from 'crypto';

// A room name is `<id>-<signature>`. Only the server can make a valid one, because the
// signature is an HMAC with the LiveKit API secret. Guests need no password: the server
// gives a token only for a room name it signed.
const SIGNATURE_LENGTH = 16;

function sign(id: string): string {
  const secret = process.env.LIVEKIT_API_SECRET;
  if (!secret) {
    throw new Error('LIVEKIT_API_SECRET is not defined');
  }
  return createHmac('sha256', secret).update(`room:${id}`).digest('hex').slice(0, SIGNATURE_LENGTH);
}

export function createSignedRoomName(): string {
  const id = randomBytes(6).toString('hex');
  return `${id}-${sign(id)}`;
}

export function isSignedRoomName(roomName: string): boolean {
  const match = /^([0-9a-f]{12})-([0-9a-f]{16})$/.exec(roomName);
  if (!match) {
    return false;
  }
  try {
    return timingSafeEqual(Buffer.from(match[2]), Buffer.from(sign(match[1])));
  } catch {
    return false;
  }
}
