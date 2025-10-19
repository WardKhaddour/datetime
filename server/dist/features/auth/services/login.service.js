import { verifyPassword } from '@/features/auth/utils/hash';
import { generateToken } from '@/features/auth/utils/token';
import { prisma } from '@/prisma-client';
export async function login(email, password) {
    const user = await prisma.user.findUnique({
        where: { email },
    });
    if (!user || !(await verifyPassword(password, user.password))) {
        throw new Error('Invalid credentials');
    }
    const token = generateToken(user);
    return {
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            createdAt: user.createdAt,
        },
        token,
    };
}
//# sourceMappingURL=login.service.js.map