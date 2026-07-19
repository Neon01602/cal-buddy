import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface OnboardingDialogProps {
  open: boolean;
  onClose: () => void;
}

const steps = [
  {
    title: "Tasks",
    description:
      "Manage your tasks, set priorities, and track their completion status.",
  },
  {
    title: "Recent Activity",
    description:
      "View a log of recent activities related to your tasks and projects.",
  },
  {
    title: "Smart Calendar",
    description:
      "Keep track of upcoming events and meetings with the integrated calendar.",
  },
];

export default function OnboardingDialog({
  open,
  onClose,
}: OnboardingDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Welcome to Cal Buddy</DialogTitle>
          <p className="text-muted-foreground text-sm text-start">
            This dashboard provides you with a centralized view of your
            tasks, recent activity, and a smart calendar. Let&apos;s take a
            quick tour:
          </p>
        </DialogHeader>

        <div className="space-y-4">
          {steps.map((step) => (
            <div key={step.title} className="flex flex-col p-4 border-b last:border-b-0">
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <Button className="w-full mt-2" onClick={onClose}>
          Got it, let&apos;s get started!
        </Button>
      </DialogContent>
    </Dialog>
  );
}
