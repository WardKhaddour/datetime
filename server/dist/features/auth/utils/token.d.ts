import { Role } from '@/prisma-client';
export declare function generateToken(user: {
    id: string;
    email: string;
    role: string;
}): string;
export declare function verifyToken(token: string): {
    id: string;
    email: string;
    role: Role;
};
//# sourceMappingURL=token.d.ts.map