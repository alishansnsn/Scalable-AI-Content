import { ContentRecord } from './types';

export const INITIAL_RECORDS: ContentRecord[] = [
    {
        id: 'rec1',
        sourceTitle: 'Future of Agentic AI 2026',
        originalDescription: 'A raw note about how agents are taking over coding.',
        status: 'pending',
        logs: [],
        lastUpdated: Date.now(),
    },
    {
        id: 'rec2',
        sourceTitle: 'React vs Vue 2025',
        originalDescription: 'Comparison of frameworks.',
        status: 'pending',
        logs: [],
        lastUpdated: Date.now(),
    },
    {
        id: 'rec3',
        sourceTitle: 'Future of Agentic AI 2026',
        originalDescription: 'Exactly the same note as rec1 to test deduplication.',
        status: 'pending',
        logs: [],
        lastUpdated: Date.now(),
    },
    {
        id: 'rec4',
        sourceTitle: 'Invalid Short Content',
        originalDescription: 'Too short.',
        status: 'pending',
        logs: [],
        lastUpdated: Date.now(),
    },
    {
        id: 'rec5',
        sourceTitle: 'DeepSeek R1 Analysis',
        originalDescription: 'Technical breakdown of the new model architecture.',
        status: 'pending',
        logs: [],
        lastUpdated: Date.now(),
    }
];
