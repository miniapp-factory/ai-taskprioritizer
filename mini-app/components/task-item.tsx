"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface Task {
  title: string;
  urgency: number;
  importance: number;
}

export default function TaskItem({ task }: { task: Task }) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
        <CardDescription>
          Urgency: {task.urgency} | Importance: {task.importance}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Task details go here.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Mark Done</Button>
      </CardFooter>
    </Card>
  );
}
