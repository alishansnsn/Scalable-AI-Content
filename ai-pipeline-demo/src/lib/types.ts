export type ProcessingStatus =
    | 'pending'
    | 'deduplicating'
    | 'duplicate'
    | 'enriching'
    | 'validating'
    | 'validation_failed'
    | 'retrying'
    | 'publishing'
    | 'published'
    | 'error';

export interface ContentRecord {
    id: string;
    sourceTitle: string;
    originalDescription: string;
    status: ProcessingStatus;
    enrichedData?: {
        title?: string;
        metaDescription?: string;
        tags?: string[];
        slug?: string;
    };
    logs: string[];
    lastUpdated: number;
}

export interface PipelineStats {
    totalDocs: number;
    published: number;
    duplicates: number;
    errors: number;
    avgTime: string;
}
