import { HarvestCalendar } from "@/components/calendar/HarvestCalendar";

export const metadata = {
  title: "Harvest Calendar",
  description: "See which crops are harvested in each month.",
};

export default function CalendarPage() {
  return <HarvestCalendar />;
}