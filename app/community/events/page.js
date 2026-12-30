import EventsList from "@/components/community/events-list";
import SampleNote from "@/components/community/sample-note";
import ui from "@/components/ui.module.css";

export const metadata = { title: "Events", description: "Monthly cooking sessions, online and in Nairobi." };

export default function EventsPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          Cook <span className={ui.highlight}>together</span>
        </h1>
        <p>Four relaxed sessions every month, each built around one recipe.</p>
      </header>
      <SampleNote />
      <EventsList />
    </main>
  );
}
