'use client';

interface TagFilterProps {
    tags: string[];
    selectedTags: string[];
    onTagToggle: (tag: string) => void;
    onClearAll: () => void;
}

export default function TagFilter({ tags, selectedTags, onTagToggle, onClearAll }: TagFilterProps) {
    if (tags.length === 0) {
        return null;
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Filter by tags:
                </h3>
                {selectedTags.length > 0 && (
                    <button
                        onClick={onClearAll}
                        className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                        Clear all
                    </button>
                )}
            </div>

            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                        <button
                            key={tag}
                            onClick={() => onTagToggle(tag)}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${isSelected
                                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                                }`}
                        >
                            {tag}
                            {isSelected && (
                                <span className="ml-1 text-xs">×</span>
                            )}
                        </button>
                    );
                })}
            </div>

            {selectedTags.length > 0 && (
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    {selectedTags.length} tag{selectedTags.length !== 1 ? 's' : ''} selected
                </p>
            )}
        </div>
    );
}