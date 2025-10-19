export declare function register(email: string, password: string, name: string): Promise<{
    user: {
        id: string;
        email: string;
        role: import("@/prisma-client").$Enums.Role;
        name: string | null;
        createdAt: Date;
    };
    token: string;
}>;
//# sourceMappingURL=register.service.d.ts.map