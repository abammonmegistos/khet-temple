import { format } from 'date-fns';

/**
 * Converts an event date stored in PST to the user's local time and formats it.
 * Event dates are entered in PST (UTC-8) / PDT (UTC-7) but stored without timezone info.
 * This function interprets them as America/Los_Angeles time and converts to the user's local timezone.
 */
export function parseEventDate(dateStr) {
  if (!dateStr) return new Date();
  
  // If the date string already has timezone info (ends with Z or +/-offset), parse directly
  if (dateStr.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(dateStr)) {
    return new Date(dateStr);
  }
  
  // The date was entered in PST/PDT. We need to figure out the correct offset.
  // Create a date object to check if it falls in PDT or PST
  const naive = new Date(dateStr);
  
  // Use Intl to determine the offset for America/Los_Angeles at that specific date
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    timeZoneName: 'shortOffset'
  });
  
  const parts = formatter.formatToParts(naive);
  const tzPart = parts.find(p => p.type === 'timeZoneName');
  // tzPart.value will be something like "GMT-8" or "GMT-7"
  const offsetMatch = tzPart?.value?.match(/GMT([+-]\d+)/);
  
  let offsetStr = '-08:00'; // default PST
  if (offsetMatch) {
    const hours = parseInt(offsetMatch[1]);
    const sign = hours >= 0 ? '+' : '-';
    offsetStr = `${sign}${String(Math.abs(hours)).padStart(2, '0')}:00`;
  }
  
  // Reconstruct the date with the correct PST/PDT offset so the browser converts to local
  return new Date(`${dateStr}${offsetStr}`);
}

export function formatEventDate(dateStr, formatStr = 'MMM d, yyyy') {
  return format(parseEventDate(dateStr), formatStr);
}

export function formatEventTime(dateStr, formatStr = 'h:mm a') {
  return format(parseEventDate(dateStr), formatStr);
}

export function formatEventDateTime(dateStr, formatStr = 'MMM d, yyyy · h:mm a') {
  return format(parseEventDate(dateStr), formatStr);
}