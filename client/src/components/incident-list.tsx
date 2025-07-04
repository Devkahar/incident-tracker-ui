import { useQuery } from "@tanstack/react-query";
import { Loader2, AlertTriangle, Plus } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import IncidentCard from "@/components/incident-card";
import type { IncidentsListResponse } from "@shared/schema";

interface IncidentListProps {
  searchQuery: string;
}

export default function IncidentList({ searchQuery }: IncidentListProps) {
  const { data: incidentsData, isLoading, error } = useQuery<IncidentsListResponse>({
    queryKey: ["/api/incidents"],
  });

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <Loader2 className="h-8 w-8 text-gray-400 animate-spin mx-auto" />
        <p className="text-gray-600 mt-4">Loading incidents...</p>
        <div className="space-y-4 mt-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-6 material-elevation-1">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Skeleton className="h-6 w-64" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                  <Skeleton className="h-4 w-full mb-3" />
                  <Skeleton className="h-4 w-3/4 mb-3" />
                  <div className="flex space-x-4">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Failed to load incidents. Please check if the backend service is running and try again.
        </AlertDescription>
      </Alert>
    );
  }

  if (!incidentsData?.data || incidentsData.data.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl text-gray-300 mb-4">📋</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No incidents found</h3>
        <p className="text-gray-600 mb-4">Get started by creating your first incident report.</p>
        <Button className="bg-[var(--material-blue)] hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" />
          Create Incident
        </Button>
      </div>
    );
  }

  // Filter incidents based on search query
  const filteredIncidents = incidentsData.data.filter((incident) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      incident.Title.toLowerCase().includes(query) ||
      incident.Description.toLowerCase().includes(query) ||
      incident.AffectedService.toLowerCase().includes(query) ||
      incident.AICategory?.toLowerCase().includes(query)
    );
  });

  if (filteredIncidents.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl text-gray-300 mb-4">🔍</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No incidents match your search</h3>
        <p className="text-gray-600">Try adjusting your search terms.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredIncidents.map((incident) => (
        <IncidentCard key={incident.ID} incident={incident} />
      ))}
    </div>
  );
}
