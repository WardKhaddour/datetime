import { hashPassword } from '@/features/auth/utils/hash';
import { generateToken } from '@/features/auth/utils/token';
import { prisma } from '@/prisma-client';
export async function register(email, password, name) {
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });
    if (existingUser) {
        throw new Error('User already exists');
    }
    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            name,
            role: 'SUBSCRIBER',
        },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
        },
    });
    const token = generateToken(user);
    return { user, token };
}
//# sourceMappingURL=register.service.js.map