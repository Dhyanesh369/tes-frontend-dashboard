"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, User, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockLeads = [
  { id: "1", name: "Alex Rivers", email: "alex@example.com", status: "Qualified", source: "Landing Page", value: "$2,400" },
  { id: "2", name: "Sarah Chen", email: "sarah@tech.co", status: "Contacted", source: "LinkedIn", value: "$5,000" },
  { id: "3", name: "Michael Vance", email: "mv@design.io", status: "New", source: "AI Agent", value: "$1,200" },
  { id: "4", name: "Elena Rossi", email: "elena@startup.it", status: "Negotiation", source: "Landing Page", value: "$12,000" },
];

export const LeadTable = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Qualified": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Negotiation": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "New": return "bg-green-500/10 text-green-500 border-green-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="rounded-2xl border bg-card/50 backdrop-blur-sm">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Lead</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Potential Value</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockLeads.map((lead) => (
            <TableRow key={lead.id} className="group transition-colors hover:bg-muted/50">
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User size={16} />
                  </div>
                  <div>
                    <p className="font-bold">{lead.name}</p>
                    <p className="text-xs text-muted-foreground">{lead.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="font-medium">
                  {lead.source}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor(lead.status)}>
                  {lead.status}
                </Badge>
              </TableCell>
              <TableCell className="font-mono font-bold text-primary">
                {lead.value}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal size={16} />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
