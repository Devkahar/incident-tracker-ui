import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Loader2, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiRequest } from "@/lib/queryClient";
import { createIncidentSchema, type CreateIncident, type IncidentResponse } from "@shared/schema";

interface IncidentFormProps {
  onSuccess?: () => void;
}

const AFFECTED_SERVICES = [
  "Web Server",
  "Database",
  "API Gateway", 
  "Authentication Service",
  "File Storage",
  "Email Service",
];

export default function IncidentForm({ onSuccess }: IncidentFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<CreateIncident>({
    resolver: zodResolver(createIncidentSchema),
    defaultValues: {
      title: "",
      description: "",
      affected_service: "",
    },
  });

  const createIncidentMutation = useMutation({
    mutationFn: async (data: CreateIncident) => {
      const response = await apiRequest("POST", "/api/incidents", data);
      return response.json() as Promise<IncidentResponse>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incidents"] });
      form.reset();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onSuccess?.();
      }, 2000);
    },
  });

  const onSubmit = (data: CreateIncident) => {
    createIncidentMutation.mutate(data);
  };

  const handleCancel = () => {
    form.reset();
    onSuccess?.();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="material-elevation-2">
        <CardHeader>
          <CardTitle className="flex items-center text-2xl font-medium text-gray-900">
            <Plus className="text-[var(--material-blue)] mr-3 h-6 w-6" />
            Create New Incident
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Incident Title *
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Brief description of the incident"
                        className="focus:ring-2 focus:ring-[var(--material-blue)] focus:border-transparent"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Description *
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Detailed description of the incident..."
                        rows={4}
                        className="resize-vertical focus:ring-2 focus:ring-[var(--material-blue)] focus:border-transparent"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="affected_service"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Affected Service *
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="focus:ring-2 focus:ring-[var(--material-blue)] focus:border-transparent">
                          <SelectValue placeholder="Select affected service..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {AFFECTED_SERVICES.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end space-x-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={createIncidentMutation.isPending}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-[var(--material-blue)] hover:bg-blue-700"
                  disabled={createIncidentMutation.isPending}
                >
                  {createIncidentMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Incident"
                  )}
                </Button>
              </div>
            </form>
          </Form>

          {/* Success Message */}
          {showSuccess && (
            <Alert className="mt-6 bg-green-50 border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Incident created successfully!
              </AlertDescription>
            </Alert>
          )}

          {/* Error Message */}
          {createIncidentMutation.error && (
            <Alert variant="destructive" className="mt-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Failed to create incident. Please try again.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
