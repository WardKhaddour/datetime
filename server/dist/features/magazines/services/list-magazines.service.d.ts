export declare function listMagazines({ skip, take, }: {
    skip?: number;
    take?: number;
}): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    slug: string;
    description: string | null;
    coverImage: string | null;
    publisherId: string;
}[]>;
//# sourceMappingURL=list-magazines.service.d.ts.map