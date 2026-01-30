import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import duration from 'dayjs/plugin/duration';

dayjs.extend(relativeTime);
dayjs.extend(duration);

/**
 * Format a date using the specified format string
 * @param date - The date to format (Date, string, or number)
 * @param format - The format string (default: 'YYYY-MM-DD')
 * @returns Formatted date string
 * @example
 * formatDate(new Date(), 'MMM DD, YYYY') // "Jan 09, 2026"
 */
export const formatDate = (
  date: Date | string | number,
  format: string = 'YYYY-MM-DD'
): string => {
  return dayjs(date).format(format);
};

/**
 * Format a date with time
 * @param date - The date to format
 * @returns Formatted date and time string
 * @example
 * formatDateTime(new Date()) // "Jan 09, 2026 10:30 AM"
 */
export const formatDateTime = (date: Date | string | number): string => {
  return dayjs(date).format('MMM DD, YYYY h:mm A');
};

/**
 * Format a date as relative time (e.g., "2 hours ago")
 * @param date - The date to format
 * @returns Relative time string
 * @example
 * formatRelativeTime(new Date(Date.now() - 3600000)) // "an hour ago"
 */
export const formatRelativeTime = (date: Date | string | number): string => {
  return dayjs(date).fromNow();
};

/**
 * Format duration in milliseconds to human-readable format
 * @param ms - Duration in milliseconds
 * @returns Formatted duration string
 * @example
 * formatDuration(150000) // "2m 30s"
 * formatDuration(3600000) // "1h 0m"
 */
export const formatDuration = (ms: number): string => {
  const dur = dayjs.duration(ms);
  const hours = Math.floor(dur.asHours());
  const minutes = dur.minutes();
  const seconds = dur.seconds();

  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (seconds > 0 && hours === 0) parts.push(`${seconds}s`);

  return parts.length > 0 ? parts.join(' ') : '0s';
};

/**
 * Format file size in bytes to human-readable format
 * @param bytes - Size in bytes
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted file size string
 * @example
 * formatFileSize(2621440) // "2.50 MB"
 * formatFileSize(1024) // "1.00 KB"
 */
export const formatFileSize = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

/**
 * Format a number with thousand separators
 * @param num - The number to format
 * @param locale - The locale to use (default: 'en-US')
 * @returns Formatted number string
 * @example
 * formatNumber(1234567) // "1,234,567"
 */
export const formatNumber = (num: number, locale: string = 'en-US'): string => {
  return new Intl.NumberFormat(locale).format(num);
};

/**
 * Format a number as a percentage
 * @param num - The number to format (0-1 or 0-100)
 * @param decimals - Number of decimal places (default: 1)
 * @param isDecimal - Whether input is decimal (0-1) or percentage (0-100) (default: true)
 * @returns Formatted percentage string
 * @example
 * formatPercentage(0.955) // "95.5%"
 * formatPercentage(95.5, 1, false) // "95.5%"
 */
export const formatPercentage = (
  num: number,
  decimals: number = 1,
  isDecimal: boolean = true
): string => {
  const value = isDecimal ? num * 100 : num;
  return `${value.toFixed(decimals)}%`;
};
