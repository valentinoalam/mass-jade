"use client"

import React from "react";
import { Button } from "@repo/ui/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@repo/ui/components/ui/tabs";
import { Separator } from "@repo/ui/components/ui/separator";
import { Card } from "@repo/ui/components/ui/card";
import { ScrollArea } from "@repo/ui/components/ui/scroll-area";
import { List, Grid, RefreshCw, AlertCircle, ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { useParticipants } from "@/contexts/participants-context";
import ParticipantCard from "@/components/itikaf/list/participant-card2";
import ParticipantTable from "@/components/itikaf/list/participant-table";
import SearchBar from "@/components/itikaf/list/searchBar";
import FieldSelector from "@/components/itikaf/list/fieldSelector";
import FilterPanel from "@/components/itikaf/list/filter-panel";
import { Badge } from "@repo/ui/components/ui/badge";

const Dashboard: React.FC = () => {
  const { 
    filteredParticipants, 
    isLoading, 
    error,
    viewMode, 
    setViewMode,
    refreshData,
    filterState
  } = useParticipants();

  const handleRefresh = () => {
    refreshData();
  };
  const getFieldDisplayName = (field: string): string => {
    const fieldNameMap: Record<string, string> = {
      "name": "Name",
      "sex": "Gender",
      "dob": "Birth Date",
      "alamat_ktp": "KTP Address",
      "alamat_domisili": "Current Address",
      "phone": "Phone Number",
      "emergency_contact.name": "Emergency Contact",
      "emergency_contact.phone": "Emergency Phone",
      "bersama": "Accompanying"
    };
    
    return fieldNameMap[field] || field;
  };

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="mt-4 text-muted-foreground">Loading participants...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <Card className="max-w-md p-6 text-center">
          <AlertCircle className="h-10 w-10 mx-auto text-destructive" />
          <h3 className="text-xl font-medium mt-4">Error Loading Data</h3>
          <p className="mt-2 text-muted-foreground">{error}</p>
          <Button onClick={handleRefresh} className="mt-4">
            Try Again
          </Button>
        </Card>
      </div>
    );
  }

  return (
     <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="w-full sm:w-auto">
          <SearchBar />
        </div>
        <div className="flex gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <FilterPanel />
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <FieldSelector />
          <Tabs 
            value={viewMode} 
            onValueChange={(v) => setViewMode(v as 'table' | 'card')}
            className="w-fit"
          >
            <TabsList className="grid w-[120px] grid-cols-2">
              <TabsTrigger value="card" className="flex items-center gap-1.5">
                <Grid className="h-4 w-4" />
                <span className="sr-only sm:not-sr-only">Cards</span>
              </TabsTrigger>
              <TabsTrigger value="table" className="flex items-center gap-1.5">
                <List className="h-4 w-4" />
                <span className="sr-only sm:not-sr-only">Table</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filterState.sortField && (
          <Badge variant="outline" className="flex items-center gap-1">
            <span>Sorted by:</span> 
            <span className="font-medium">{getFieldDisplayName(filterState.sortField)}</span>
            {filterState.sortDirection === 'asc' 
              ? <ArrowDownAZ className="h-3 w-3 ml-1" /> 
              : <ArrowUpAZ className="h-3 w-3 ml-1" />
            }
          </Badge>
        )}
        
        {filterState.jenisKelamin !== 'all' && (
          <Badge variant="outline">
            Gender: {filterState.jenisKelamin === 'L' ? 'Male (L)' : 'Female (P)'}
          </Badge>
        )}
        
        {filterState.ageGroup !== 'all' && (
          <Badge variant="outline">
            Age Group: {
              filterState.ageGroup === 'child' ? 'Children (0-12)' :
              filterState.ageGroup === 'teen' ? 'Teens (13-17)' :
              filterState.ageGroup === 'adult' ? 'Adults (18-59)' :
              'Seniors (60+)'
            }
          </Badge>
        )}
        
        {filterState.addressFilter && (
          <Badge variant="outline">
            Address contains: {filterState.addressFilter}
          </Badge>
        )}
      </div>

      <Separator />

      <div className="pt-2">
        {filteredParticipants.length === 0 ? (
          <div className="min-h-[200px] flex items-center justify-center">
            <div className="text-center">
              <p className="text-xl font-medium">No participants found</p>
              <p className="text-muted-foreground mt-1">Try adjusting your search or filters</p>
            </div>
          </div>
        ) : (
          <>
            {viewMode === "card" ? (
              <ScrollArea className="h-[calc(100vh-240px)]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-1">
                  {filteredParticipants.map((participant) => (
                    <ParticipantCard 
                      key={participant.id} 
                      participant={participant} 
                    />
                  ))}
                </div>
              </ScrollArea>
            ) : (
              <ScrollArea className="h-[calc(100vh-240px)]">
                <ParticipantTable participants={filteredParticipants} />
              </ScrollArea>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;