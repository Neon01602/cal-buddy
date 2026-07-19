import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { Priority, Task } from "@/lib/types";
import { useCallback } from "react";

export const useTasks = (onActivity?: (content: string) => void) => {
  const [tasks, setTasks] = useLocalStorageState<Task[]>("tasks", []);

  const addTask = useCallback(
    (title: string, priority: Priority = "medium") => {
      const trimmed = title.trim();
      if (!trimmed) return;

      const newTask: Task = {
        id: Date.now().toString(),
        title: trimmed,
        priority,
        completed: false,
      };

      setTasks((prev) => [...prev, newTask]);
      onActivity?.(`You created a new ${priority} priority task: ${trimmed}`);
    },
    [setTasks, onActivity],
  );

  const toggleTaskCompletion = useCallback(
    (id: string) => {
      setTasks((prev) => {
        const task = prev.find((t) => t.id === id);
        if (task) {
          onActivity?.(
            `You ${task.completed ? "uncompleted" : "completed"} the task: ${task.title}`,
          );
        }
        return prev.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t,
        );
      });
    },
    [setTasks, onActivity],
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => {
        const task = prev.find((t) => t.id === id);
        if (task) {
          onActivity?.(`You deleted the task: ${task.title}`);
        }
        return prev.filter((t) => t.id !== id);
      });
    },
    [setTasks, onActivity],
  );

  return { tasks, addTask, toggleTaskCompletion, deleteTask, setTasks };
};
