import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { Activity } from "@/lib/types";
import { useCallback } from "react";

const defaultActivities: Activity[] = [
  {
    id: "1",
    type: "comment",
    content: "John Doe commented on your task",
    user: "JD",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "2",
    type: "meeting",
    content: "New meeting scheduled: Project Review",
    user: "System",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    type: "message",
    content: "You have a new message from Sarah",
    user: "Sarah",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
];

export const useActivityLog = () => {
  const [activities, setActivities] = useLocalStorageState<Activity[]>(
    "activities",
    defaultActivities,
  );

  const logActivity = useCallback(
    (content: string, type: Activity["type"] = "comment", user = "You") => {
      const activity: Activity = {
        id: Date.now().toString(),
        type,
        content,
        user,
        timestamp: new Date(),
      };
      setActivities((prev) => [activity, ...prev]);
    },
    [setActivities],
  );

  const clearActivities = useCallback(() => {
    setActivities([
      {
        id: Date.now().toString(),
        type: "comment",
        content: "You cleared the recent activity list",
        user: "You",
        timestamp: new Date(),
      },
    ]);
  }, [setActivities]);

  return { activities, logActivity, clearActivities };
};
