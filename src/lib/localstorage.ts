export interface Resource {
    id: string;
    url: string;
    title: string;
    description?: string;
    tags: string[];
    notes?: string;
    createdAt: string;
}

const STORAGE_KEY = 'devshelf-resources';

export function getResources(): Resource[] {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return [];
    }
}

export function saveResources(resources: Resource[]): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resources));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

export function addResource(resource: Omit<Resource, 'id' | 'createdAt'>): Resource {
    const newResource: Resource = {
        ...resource,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
    };

    const resources = getResources();
    resources.unshift(newResource); // Add to beginning
    saveResources(resources);

    return newResource;
}

export function updateResource(id: string, updates: Partial<Omit<Resource, 'id' | 'createdAt'>>): void {
    const resources = getResources();
    const index = resources.findIndex(r => r.id === id);

    if (index !== -1) {
        resources[index] = { ...resources[index], ...updates };
        saveResources(resources);
    }
}

export function deleteResource(id: string): void {
    const resources = getResources();
    const filtered = resources.filter(r => r.id !== id);
    saveResources(filtered);
}

export function searchResources(query: string, selectedTags: string[] = []): Resource[] {
    const resources = getResources();
    const lowerQuery = query.toLowerCase();

    return resources.filter(resource => {
        // Text search
        const matchesText = !query ||
            resource.title.toLowerCase().includes(lowerQuery) ||
            resource.description?.toLowerCase().includes(lowerQuery) ||
            resource.notes?.toLowerCase().includes(lowerQuery) ||
            resource.url.toLowerCase().includes(lowerQuery);

        // Tag filter
        const matchesTags = selectedTags.length === 0 ||
            selectedTags.every(tag => resource.tags.includes(tag));

        return matchesText && matchesTags;
    });
}

export function getAllTags(): string[] {
    const resources = getResources();
    const tagSet = new Set<string>();

    resources.forEach(resource => {
        resource.tags.forEach(tag => tagSet.add(tag));
    });

    return Array.from(tagSet).sort();
}