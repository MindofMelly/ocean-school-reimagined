import { useEffect, useState } from "react";

// One list for every event on the site (home banner, pop-up, Bulletin).
// Each event disappears on its own once `endsAt` has passed, so add new events here
// and old ones clean themselves up. Times are Atlanta time (-05:00).
export type SchoolEvent = {
  id: string;
  title: string;
  tag: string;
  when: string;
  where: string;
  endsAt: string;
  flyer?: string;
  flyerAlt?: string;
  url?: string;
  urlLabel?: string;
};

export const events: SchoolEvent[] = [
  {
    id: "kwanzaa-2026",
    title: "Kilombo's Kwanzaa Celebration",
    tag: "School-wide community celebration",
    when: "Friday, December 18, 2026 · 6:00–8:30 PM",
    where: "Kilombo, 2575 Snapfinger Rd., Decatur, GA 30034",
    endsAt: "2026-12-18T20:30:00-05:00",
    flyer: "/images/kwanzaa-2026.jpg",
    flyerAlt: "You're invited to our Kilombo Kwanzaa Celebration, December 18th, 6 PM to 8:30 PM, Kilombo Academic & Cultural Institute, 2575 Snapfinger Rd., Decatur, GA 30034",
  },
  {
    id: "kujichagulia-mxgm-2026",
    title: "Kilombo performs at Kujichagulia, hosted by MXGM",
    tag: "Kilombo performs",
    when: "7:00 PM",
    where: "Mount Welcome Baptist Church, 581 Parker Ave., Decatur, GA 30032",
    endsAt: "2026-12-27T21:30:00-05:00",
  },
];

export function upcomingEvents(now: Date = new Date()) {
  return events
    .filter((e) => new Date(e.endsAt).getTime() > now.getTime())
    .sort((a, b) => new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime());
}

// Re-checks on the visitor's own clock after the page loads (and every minute),
// so a page cached before an event ended still drops it.
export function useUpcomingEvents() {
  const [list, setList] = useState(() => upcomingEvents());
  useEffect(() => {
    const tick = () => setList(upcomingEvents());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return list;
}
