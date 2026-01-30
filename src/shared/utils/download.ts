/**
 * Download a file from a URL
 * @param url - The URL of the file to download
 * @param filename - The name to save the file as (optional)
 * @returns Promise that resolves when download starts
 * @example
 * await downloadFile('https://example.com/file.pdf', 'document.pdf')
 */
export const downloadFile = async (
  url: string,
  filename?: string
): Promise<void> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to download file: ${response.statusText}`);
    }

    const blob = await response.blob();
    const finalFilename =
      filename || url.split('/').pop() || 'downloaded-file';
    downloadBlob(blob, finalFilename);
  } catch (error) {
    console.error('Error downloading file:', error);
    throw error;
  }
};

/**
 * Download a Blob as a file
 * @param blob - The Blob to download
 * @param filename - The name to save the file as
 * @example
 * const blob = new Blob(['Hello, World!'], { type: 'text/plain' })
 * downloadBlob(blob, 'hello.txt')
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();

  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Download data as a JSON file
 * @param data - The data to download as JSON
 * @param filename - The name to save the file as (without extension)
 * @example
 * downloadJSON({ name: 'John', age: 30 }, 'user-data')
 * // Downloads as 'user-data.json'
 */
export const downloadJSON = <T>(data: T, filename: string): void => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const finalFilename = filename.endsWith('.json')
    ? filename
    : `${filename}.json`;
  downloadBlob(blob, finalFilename);
};

/**
 * Download text as a file
 * @param text - The text content to download
 * @param filename - The name to save the file as
 * @param mimeType - The MIME type of the file (default: 'text/plain')
 * @example
 * downloadText('Hello, World!', 'greeting.txt')
 * downloadText('<h1>Hello</h1>', 'page.html', 'text/html')
 */
export const downloadText = (
  text: string,
  filename: string,
  mimeType: string = 'text/plain'
): void => {
  const blob = new Blob([text], { type: mimeType });
  downloadBlob(blob, filename);
};

/**
 * Download a CSV file from array of objects
 * @param data - Array of objects to convert to CSV
 * @param filename - The name to save the file as (without extension)
 * @example
 * const data = [
 *   { name: 'John', age: 30 },
 *   { name: 'Jane', age: 25 }
 * ]
 * downloadCSV(data, 'users')
 * // Downloads as 'users.csv'
 */
export const downloadCSV = <T extends Record<string, any>>(
  data: T[],
  filename: string
): void => {
  if (data.length === 0) {
    throw new Error('Cannot download empty data');
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);
  const csvRows: string[] = [];

  // Add header row
  csvRows.push(headers.join(','));

  // Add data rows
  for (const row of data) {
    const values = headers.map((header) => {
      const value = row[header];
      // Escape quotes and wrap in quotes if contains comma or quote
      const stringValue = String(value);
      if (stringValue.includes(',') || stringValue.includes('"')) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    });
    csvRows.push(values.join(','));
  }

  const csvContent = csvRows.join('\n');
  const finalFilename = filename.endsWith('.csv')
    ? filename
    : `${filename}.csv`;
  downloadText(csvContent, finalFilename, 'text/csv');
};
