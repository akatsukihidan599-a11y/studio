
"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSearch } from "@/hooks/use-search";

interface SearchInputProps {
    onSearch: (query: string) => void;
}

export default function SearchInput({ onSearch }: SearchInputProps) {
    const { searchQuery, setSearchQuery, handleSearch } = useSearch(onSearch);

    return (
        <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search for any anime..."
                className="w-full pl-9 md:w-64 lg:w-96"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </form>
    );
}

