import React from 'react';
import { Database } from 'lucide-react';

export default function EmptyState({ title = "No Data Available", message = "There is not enough data in the document to generate this section." }) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-bg-surface border border-border-subtle border-dashed shadow-sm rounded">
            <div className="w-12 h-12 rounded-full bg-bg-elevated flex items-center justify-center mb-4 text-text-muted shadow-sm">
                <Database strokeWidth={1.5} size={20} />
            </div>
            <h3 className="text-text-primary text-h3 mb-2">{title}</h3>
            <p className="text-text-secondary text-body max-w-sm">{message}</p>
        </div>
    );
}
