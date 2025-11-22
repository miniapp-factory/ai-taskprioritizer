"use client";

import { useState } from "react";
import TaskItem, { Task } from "./task-item";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([
    { title: "Finish report", urgency: 5, importance: 4 },
    { title: "Reply emails", urgency: 3, importance: 3 },
    { title: "Plan meeting", urgency: 4, importance: 2 },
    { title: "Update docs", urgency: 2, importance: 5 },
  ]);

  const sortedTasks = [...tasks].sort((a, b) => {
    if (b.urgency !== a.urgency) return b.urgency - a.urgency;
    return b.importance - a.importance;
  });

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Task Ranking</CardTitle>
      </CardHeader>
      <div className="flex flex-col gap-4 p-4">
        {sortedTasks.map((task, idx) => (
          <TaskItem key={idx} task={task} />
        ))}
      </div>
    </Card>
  );
}
