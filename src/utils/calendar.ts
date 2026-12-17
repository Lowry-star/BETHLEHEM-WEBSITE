import type { ChurchEvent } from '../data/churchData';

export function downloadEventIcs(event: ChurchEvent): void {
  const uid = `${event.id}@copbethlehemdistrict.org`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Church of Pentecost Bethlehem District//District Calendar//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTART:${event.isoStart}`,
    `DTEND:${event.isoEnd}`,
    `SUMMARY:${event.title} — COP Bethlehem District`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.location}, Ashaiman Area, Greater Accra, Ghana`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
