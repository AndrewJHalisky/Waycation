export async function addEventToCalendar(
  title: string,
  startDate: Date,
  endDate: Date,
  notes?: string
) {
  const defaultCalendar = await Calendar.getDefaultCalendarAsync();

  const eventId = await Calendar.createEventAsync(defaultCalendar.id, {
    title,
    startDate,
    endDate,
    notes,
    timeZone: 'UTC',
  });

  return eventId;
}