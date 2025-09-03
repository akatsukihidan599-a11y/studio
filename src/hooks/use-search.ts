
"use client";

import { useState } from 'react';

export function useSearch(onSearch: (query: string) => void) {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSearch(searchQuery);
    };

    return {
        searchQuery,
        setSearchQuery,
        handleSearch
    };
}
