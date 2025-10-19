export declare function getUserById(id: string): Promise<{
    id: string;
    email: string;
    role: import("@/prisma-client").$Enums.Role;
    name: string | null;
    createdAt: Date;
} | null>;
//# sourceMappingURL=get-user.service.d.ts.map