import { UpdateMagazineInput } from '../types';
export declare function updateMagazine(id: string, data: UpdateMagazineInput): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    slug: string;
    description: string | null;
    coverImage: string | null;
    publisherId: string;
}>;
//# sourceMappingURL=update-magazine.service.d.ts.map