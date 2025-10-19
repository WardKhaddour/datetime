import { MagazineInput } from '../types';
export declare function createMagazine(magazine: MagazineInput): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    slug: string;
    description: string | null;
    coverImage: string | null;
    publisherId: string;
}>;
//# sourceMappingURL=create-magazine.service.d.ts.map