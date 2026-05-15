"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Target, DollarSign, Clock } from "lucide-react";

export const PipelineOverview = () => {
  const stats = [
    { label: "Pipeline Value", value: "$142,500", icon: DollarSign, color: "text-green-500", trend: "+12%" },
    { label: "Active Deals", value: "24", icon: Target, color: "text-blue-500", trend: "+3" },
    { label: "Avg. Close Time", value: "14 Days", icon: Clock, color: "text-orange-500", trend: "-2 Days" },
    { label: "Conversion Rate", value: "18.4%", icon: TrendingUp, color: "text-purple-500", trend: "+2.1%" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-none bg-muted/50 shadow-none backdrop-blur-sm transition-all hover:bg-muted">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
            <stat.icon className={cn("h-4 w-4", stat.color)} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className={stat.trend.startsWith("+") ? "text-green-500" : "text-red-500"}>
                {stat.trend}
              </span>{" "}
              vs last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// Helper for Tailwind classes
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
