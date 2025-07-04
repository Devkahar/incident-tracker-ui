import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, RefreshCw, List } from "lucide-react";
import IncidentForm from "@/components/incident-form";
import IncidentList from "@/components/incident-list";

export default function IncidentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[var(--material-blue)] text-white material-elevation-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <List className="h-6 w-6" />
              <h1 className="text-xl font-medium">Incident Management</h1>
            </div>
            <nav className="hidden md:flex space-x-4">
              <Button
                variant={showForm ? "secondary" : "ghost"}
                className={`text-white hover:bg-blue-700 ${showForm ? 'bg-blue-700' : ''}`}
                onClick={() => setShowForm(true)}
              >
                Create Incident
              </Button>
              <Button
                variant={!showForm ? "secondary" : "ghost"}
                className={`text-white hover:bg-blue-700 ${!showForm ? 'bg-blue-700' : ''}`}
                onClick={() => setShowForm(false)}
              >
                Incident List
              </Button>
            </nav>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white hover:bg-blue-700"
            >
              <div className="w-6 h-6 flex flex-col justify-center">
                <span className="block w-5 h-0.5 bg-white mb-1"></span>
                <span className="block w-5 h-0.5 bg-white mb-1"></span>
                <span className="block w-5 h-0.5 bg-white"></span>
              </div>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showForm ? (
          <IncidentForm onSuccess={() => setShowForm(false)} />
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <div className="flex items-center">
                <List className="text-gray-600 mr-3 h-6 w-6" />
                <h2 className="text-2xl font-medium text-gray-900">Incident Reports</h2>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search incidents..."
                    className="pl-10 w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button size="icon" variant="outline">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <IncidentList searchQuery={searchQuery} />
          </div>
        )}
      </div>

      {/* Floating Action Button for mobile */}
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full material-elevation-4 md:hidden bg-[var(--material-blue)] hover:bg-blue-700"
        size="icon"
        onClick={() => setShowForm(true)}
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
}
