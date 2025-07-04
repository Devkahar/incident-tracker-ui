import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, FileText, Server, Brain, History, Info, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { formatDate, formatDateTime, getSeverityBadgeColor, getStatusBadgeColor } from "@/lib/utils";
import type { IncidentsListResponse, Incident } from "@shared/schema";

export default function IncidentDetailPage() {
  const [, params] = useRoute("/incidents/:id");
  const incidentId = params?.id;

  const { data: incidentsData, isLoading, error } = useQuery<IncidentsListResponse>({
    queryKey: ["/api/incidents"],
  });

  const incident = incidentsData?.data?.find(i => i.ID === parseInt(incidentId || "0"));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-10 w-40 mb-6" />
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-3/4" />
              <div className="flex space-x-2">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/incidents">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Incidents
            </Button>
          </Link>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Failed to load incident details. Please try again later.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/incidents">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Incidents
            </Button>
          </Link>
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Incident not found.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  const severityColor = getSeverityBadgeColor(incident.AISeverity);
  const statusColor = getStatusBadgeColor(incident.RequestStatus);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/incidents">
          <Button variant="ghost" className="mb-6 text-[var(--material-blue)] hover:text-blue-700">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Incidents
          </Button>
        </Link>

        <Card className="material-elevation-2 overflow-hidden">
          {/* Header */}
          <div className={`px-6 py-4 border-l-4 ${incident.AISeverity.toLowerCase() === 'critical' ? 'severity-critical bg-red-50' : 
            incident.AISeverity.toLowerCase() === 'high' ? 'severity-high bg-orange-50' :
            incident.AISeverity.toLowerCase() === 'medium' ? 'severity-medium bg-yellow-50' :
            'severity-low bg-green-50'
          }`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <div>
                <h1 className="text-2xl font-medium text-gray-900 mb-2">{incident.Title}</h1>
                <div className="flex flex-wrap items-center space-x-4">
                  {incident.AISeverity && (
                    <Badge className={severityColor}>
                      <AlertTriangle className="mr-1 h-3 w-3" />
                      {incident.AISeverity} Severity
                    </Badge>
                  )}
                  <Badge className={statusColor}>
                    {incident.RequestStatus === "COMPLETED" ? (
                      <CheckCircle className="mr-1 h-3 w-3" />
                    ) : (
                      <Clock className="mr-1 h-3 w-3" />
                    )}
                    {incident.RequestStatus}
                  </Badge>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                <p>Incident #{incident.ID}</p>
                <p>{formatDate(incident.CreatedAt)}</p>
              </div>
            </div>
          </div>

          <CardContent className="p-6 space-y-8">
            {/* Description */}
            <div>
              <CardTitle className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Description
              </CardTitle>
              <p className="text-gray-700 leading-relaxed">{incident.Description}</p>
            </div>

            {/* Affected Service */}
            <div>
              <CardTitle className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                <Server className="mr-2 h-5 w-5" />
                Affected Service
              </CardTitle>
              <div className="bg-gray-50 rounded-lg p-4">
                <Badge variant="outline" className="bg-blue-100 text-blue-800">
                  <Server className="mr-2 h-4 w-4" />
                  {incident.AffectedService}
                </Badge>
              </div>
            </div>

            {/* AI Analysis */}
            <div>
              <CardTitle className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                <Brain className="mr-2 h-5 w-5" />
                AI Analysis
              </CardTitle>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">AI Model</label>
                  <span className="text-gray-900">{incident.AIModel}</span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  {incident.AICategory && (
                    <Badge variant="outline" className="bg-purple-100 text-purple-800">
                      {incident.AICategory}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* History */}
            <div>
              <CardTitle className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                <History className="mr-2 h-5 w-5" />
                History
              </CardTitle>
              <div className="space-y-4">
                {incident.RequestStatus === "COMPLETED" && (
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="text-white h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Incident Resolved</p>
                      <p className="text-sm text-gray-500">{formatDate(incident.UpdatedAt)}</p>
                      <p className="text-sm text-gray-700">AI analysis completed and incident processed.</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <Brain className="text-white h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">AI Analysis Started</p>
                    <p className="text-sm text-gray-500">{formatDate(incident.CreatedAt)}</p>
                    <p className="text-sm text-gray-700">Incident submitted for AI analysis and categorization.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <AlertTriangle className="text-white h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Incident Created</p>
                    <p className="text-sm text-gray-500">{formatDate(incident.CreatedAt)}</p>
                    <p className="text-sm text-gray-700">Initial incident report submitted.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Metadata */}
            <div>
              <CardTitle className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                <Info className="mr-2 h-5 w-5" />
                Metadata
              </CardTitle>
              <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Created At</label>
                  <span className="text-sm text-gray-900">{formatDateTime(incident.CreatedAt)}</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Last Updated</label>
                  <span className="text-sm text-gray-900">{formatDateTime(incident.UpdatedAt)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
