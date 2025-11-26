import React from "react";
import { Filter, ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { Button } from "@repo/ui/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@repo/ui/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@repo/ui/components/ui/select";
import { Label } from "@repo/ui/components/ui/label";
import { Input } from "@repo/ui/components/ui/input";
import { Separator } from "@repo/ui/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@repo/ui/components/ui/radio-group";
import { AgeGroup, ParticipantField } from "@/types/participant";
import { useParticipants } from "@/contexts/participants-context";

const FilterPanel: React.FC = () => {
  const { 
    filterState, 
    setSortField, 
    setSortDirection, 
    setJenisKelamin, 
    setAgeGroup, 
    setAddressFilter 
  } = useParticipants();

  const handleSortDirectionToggle = () => {
    setSortDirection(filterState.sortDirection === 'asc' ? 'desc' : 'asc');
  };

  return (
<Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1">
          <Filter className="h-3.5 w-3.5" />
          <span>Filter</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Sort Options</h4>
            <div className="space-y-2">
              <Label>Sort by Field</Label>
              <Select 
                value={filterState.sortField} 
                onValueChange={(value) => setSortField(value as ParticipantField)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select field to sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nama">Name</SelectItem>
                  <SelectItem value="jenis-kelamin">Gender</SelectItem>
                  <SelectItem value="tanggal-lahir">Birth Date</SelectItem>
                  <SelectItem value="bersama">Accompanying</SelectItem>
                  <SelectItem value="no-hp_pribadi">Phone Number</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2 mt-2">
              <Label className="mr-2">Direction:</Label>
              <Button
                variant={filterState.sortDirection === 'asc' ? "default" : "outline"}
                size="sm"
                onClick={handleSortDirectionToggle}
                className="h-8 gap-1"
              >
                <ArrowDownAZ className="h-3.5 w-3.5" />
                <span>A-Z</span>
              </Button>
              <Button
                variant={filterState.sortDirection === 'desc' ? "default" : "outline"}
                size="sm"
                onClick={handleSortDirectionToggle}
                className="h-8 gap-1"
              >
                <ArrowUpAZ className="h-3.5 w-3.5" />
                <span>Z-A</span>
              </Button>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Filter by Sex</h4>
            <Select 
              value={filterState.jenisKelamin} 
              onValueChange={setJenisKelamin}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="L">Male (L)</SelectItem>
                <SelectItem value="P">Female (P)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Filter by Age Group</h4>
            <RadioGroup 
              value={filterState.ageGroup} 
              onValueChange={(value) => setAgeGroup(value as AgeGroup)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all">All</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="child" id="child" />
                <Label htmlFor="child">Children (0-12)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="teen" id="teen" />
                <Label htmlFor="teen">Teens (13-17)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="adult" id="adult" />
                <Label htmlFor="adult">Adults (18-59)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="senior" id="senior" />
                <Label htmlFor="senior">Seniors (60+)</Label>
              </div>
            </RadioGroup>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Filter by Address</h4>
            <Input 
              placeholder="Enter address keywords" 
              value={filterState.addressFilter}
              onChange={(e) => setAddressFilter(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Search in both KTP and current address
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default FilterPanel;