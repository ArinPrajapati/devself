'use client';

import { Resource } from '@/lib/localstorage';
import { useState } from 'react';

interface ResourceCardProps {
    resource: Resource;
    onEdit: (id: string, updates: Partial<Omit<Resource, 'id' | 'createdAt'>>) => void;
    onDelete: (id: string) => void;
}

export default function ResourceCard({ resource, onEdit, onDelete }: ResourceCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        title: resource.title,
        description: resource.description || '',
        notes: resource.notes || '',
        tags: resource.tags.join(', ')
    });

    const handleSave = () => {
        onEdit(resource.id, {
            title: editData.title,
            description: editData.description || undefined,
            notes: editData.notes || undefined,
            tags: editData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditData({
            title: resource.title,
            description: resource.description || '',
            notes: resource.notes || '',
            tags: resource.tags.join(', ')
        });
        setIsEditing(false);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow">
            {isEditing ? (
                <div className="space-y-4">
                    <input
                        type="text"
                        value={editData.title}
                        onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Title"
                    />

                    <textarea
                        value={editData.description}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Description"
                        rows={2}
                    />

                    <textarea
                        value={editData.notes}
                        onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Notes"
                        rows={2}
                    />

                    <input
                        type="text"
                        value={editData.tags}
                        onChange={(e) => setEditData({ ...editData, tags: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Tags (comma-separated)"
                    />

                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                        >
                            Save
                        </button>
                        <button
                            onClick={handleCancel}
                            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                            {resource.title}
                        </h3>
                        <div className="flex gap-2 ml-4">
                            <button
                                onClick={() => setIsEditing(true)}
                                className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                                title="Edit"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </button>
                            <button
                                onClick={() => onDelete(resource.id)}
                                className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                                title="Delete"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {resource.description && (
                        <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
                            {resource.description}
                        </p>
                    )}

                    <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm break-all mb-3 block"
                    >
                        {resource.url}
                    </a>

                    {resource.notes && (
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-md p-3 mb-3">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Notes:</span> {resource.notes}
                            </p>
                        </div>
                    )}

                    {resource.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                            {resource.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 rounded-full text-xs"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="text-xs text-gray-500 dark:text-gray-400">
                        Added {formatDate(resource.createdAt)}
                    </div>
                </>
            )}
        </div>
    );
}