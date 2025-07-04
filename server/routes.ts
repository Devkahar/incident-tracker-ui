import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Proxy routes to the external incident API
  // Since the backend API is external at localhost:8088, we'll create proxy endpoints
  
  app.get("/api/incidents", async (req, res) => {
    try {
      const response = await fetch("http://localhost:8088/v1/incidents");
      if (!response.ok) {
        throw new Error(`API responded with status ${response.status}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Error fetching incidents:", error);
      res.status(500).json({ 
        message: "Failed to fetch incidents",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.post("/api/incidents", async (req, res) => {
    try {
      const response = await fetch("http://localhost:8088/v1/incidents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      });
      
      if (!response.ok) {
        throw new Error(`API responded with status ${response.status}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Error creating incident:", error);
      res.status(500).json({ 
        message: "Failed to create incident",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
