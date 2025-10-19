export declare function login(email: string, password: string): Promise<{
    user: {
        id: string;
        email: string;
        name: string | null;
        role: import("@/prisma-client").$Enums.Role;
        createdAt: Date;
    };
    token: string;
}>;
//# sourceMappingURL=login.service.d.ts.map