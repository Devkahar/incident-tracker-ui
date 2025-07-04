import { Link } from "wouter";
import { ChevronRight, Server, Tag, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, getSeverityColor, getSeverityBadgeColor, getStatusBadgeColor } from "@/lib/utils";
import type { Incident } from "@shared/schema";

interface IncidentCardProps {
  incident: Incident;
}

export default function IncidentCard({ incident }: IncidentCardProps) {
  const severityColor = getSeverityColor(incident.AISeverity);
  const severityBadgeColor = getSeverityBadgeColor(incident.AISeverity);
  const statusBadgeColor = getStatusBadgeColor(incident.RequestStatus);

  return (
    <Link href={`/incidents/${incident.ID}`}>
      <Card className={`material-elevation-1 hover:material-elevation-2 transition-all cursor-pointer border-l-4 ${severityColor}`}>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-lg font-medium text-gray-900">{incident.Title}</h3>
                {incident.AISeverity && (
                  <Badge className={severityBadgeColor}>
                    <AlertTriangle className="mr-1 h-3 w-3" />
                    {incident.AISeverity}
                  </Badge>
                )}
              </div>
              <p className="text-gray-600 mb-3 line-clamp-2">{incident.Description}</p>
              <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <Server className="mr-1 h-4 w-4" />
                  {incident.AffectedService}
                </span>
                {incident.AICategory && (
                  <span className="flex items-center">
                    <Tag className="mr-1 h-4 w-4" />
                    {incident.AICategory}
                  </span>
                )}
                <span className="flex items-center">
                  <Clock className="mr-1 h-4 w-4" />
                  {formatDate(incident.CreatedAt)}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className={statusBadgeColor}>
                {incident.RequestStatus === "COMPLETED" ? (
                  <CheckCircle className="mr-1 h-3 w-3" />
                ) : (
                  <div className="mr-1 h-3 w-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                )}
                {incident.RequestStatus}
              </Badge>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
