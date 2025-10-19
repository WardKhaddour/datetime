import { CommentInput } from '../types';
export declare function createComment(data: CommentInput & {
    authorId: string;
}): Promise<{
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
}>;
//# sourceMappingURL=create-comment.service.d.ts.map