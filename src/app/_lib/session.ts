import { cookies } from 'next/headers';
import { UserType } from '../_types/user';

// Set session cookie
export const setSession = async (user: UserType) => {
    (await cookies()).set('session', JSON.stringify(user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 *7, // 1 week
        path: '/',
    });
}

// Get session cookie
export const getSession = async (): Promise<UserType | null> => {
    const session = (await cookies()).get('session')?.value;
    if (!session) return null;
    return JSON.parse(session) as UserType;
}

// Clear session cookie
export const clearSession = async () => {
    (await cookies()).delete('session');
}
