export declare function findMagazineById(id: string): Promise<({
    publisher: {
        id: string;
        email: string;
        role: import("@/prisma-client").$Enums.Role;
        password: string;
        name: string | null;
        avatar: string | null;
        emailVerified: Date | null;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    slug: string;
    description: string | null;
    coverImage: string | null;
    publisherId: string;
}) | null>;
export declare function findMagazineBySlug(slug: string): Promise<({
    publisher: {
        id: string;
        email: string;
        role: import("@/prisma-client").$Enums.Role;
        password: string;
        name: string | null;
        avatar: string | null;
        emailVerified: Date | null;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    slug: string;
    description: string | null;
    coverImage: string | null;
    publisherId: string;
}) | null>;
//# sourceMappingURL=get-magazine.service.d.ts.map