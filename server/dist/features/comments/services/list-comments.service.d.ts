export declare function listComments(magazineId: string): Promise<({
    author: {
        id: string;
        email: string;
        name: string | null;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    content: string;
    magazineId: string;
    deletedAt: Date | null;
    authorId: string;
})[]>;
//# sourceMappingURL=list-comments.service.d.ts.map