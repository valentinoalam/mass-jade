import React, { useState, useEffect } from "react";
import { Input } from "@repo/ui/components/ui/input";
import { Search, X } from "lucide-react";
import { useParticipants } from "@/contexts/participants-context";

const SearchBar: React.FC = () => {
  const { filterState, setSearchQuery } = useParticipants();
  const [localQuery, setLocalQuery] = useState(filterState.searchQuery);

  // Update local query when context search query changes
  useEffect(() => {
    setLocalQuery(filterState.searchQuery);
  }, [filterState.searchQuery]);

  // Debounce search updates
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  const handleClear = () => {
    setLocalQuery("");
    setSearchQuery("");
  };

  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Search participants..."
        className="pl-10 pr-10 h-10"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
      />
      {localQuery && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;