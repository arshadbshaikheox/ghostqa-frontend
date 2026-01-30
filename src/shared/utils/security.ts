/**
 * Mask sensitive data, showing only the last N characters
 * @param value - The sensitive value to mask
 * @param visibleChars - Number of characters to show at the end (default: 4)
 * @param maskChar - Character to use for masking (default: '*')
 * @returns Masked string
 * @example
 * maskSensitiveData('1234567890123456') // "************3456"
 * maskSensitiveData('secret@email.com', 8) // "********mail.com"
 * maskSensitiveData('password', 2, '#') // "######rd"
 */
export const maskSensitiveData = (
  value: string,
  visibleChars: number = 4,
  maskChar: string = '*'
): string => {
  if (value.length <= visibleChars) {
    return maskChar.repeat(value.length);
  }

  const visiblePart = value.slice(-visibleChars);
  const maskLength = value.length - visibleChars;
  return maskChar.repeat(maskLength) + visiblePart;
};

/**
 * Sanitize a filename by removing/replacing unsafe characters
 * @param filename - The filename to sanitize
 * @param replacement - Character to replace unsafe chars with (default: '_')
 * @returns Sanitized filename
 * @example
 * sanitizeFilename('my file.txt') // "my_file.txt"
 * sanitizeFilename('file/with\\bad:chars.doc') // "file_with_bad_chars.doc"
 * sanitizeFilename('test | file.txt', '-') // "test-file.txt"
 */
export const sanitizeFilename = (
  filename: string,
  replacement: string = '_'
): string => {
  // Remove or replace characters that are unsafe in filenames
  // Unsafe: < > : " / \ | ? * and control characters (0-31)
  const unsafeCharsRegex = /[<>:"/\\|?*\x00-\x1f]/g;

  // Replace unsafe characters
  let sanitized = filename.replace(unsafeCharsRegex, replacement);

  // Remove leading/trailing dots and spaces
  sanitized = sanitized.replace(/^[.\s]+|[.\s]+$/g, '');

  // Replace multiple consecutive replacement chars with single one
  const multipleReplacementRegex = new RegExp(`${replacement}+`, 'g');
  sanitized = sanitized.replace(multipleReplacementRegex, replacement);

  // Ensure filename is not empty after sanitization
  if (sanitized.length === 0) {
    sanitized = 'unnamed';
  }

  // Limit filename length (common filesystem limit is 255)
  const maxLength = 255;
  if (sanitized.length > maxLength) {
    const extension = sanitized.split('.').pop() || '';
    const nameWithoutExt = sanitized.substring(
      0,
      sanitized.length - extension.length - 1
    );
    const maxNameLength = maxLength - extension.length - 1;
    sanitized = `${nameWithoutExt.substring(0, maxNameLength)}.${extension}`;
  }

  return sanitized;
};

/**
 * Validate if a file has an allowed type
 * @param file - The file to validate
 * @param allowedTypes - Array of allowed MIME types or extensions
 * @returns True if file type is valid, false otherwise
 * @example
 * isValidFileType(imageFile, ['image/png', 'image/jpeg', '.jpg']) // true
 * isValidFileType(exeFile, ['image/png', 'image/jpeg']) // false
 */
export const isValidFileType = (
  file: File,
  allowedTypes: string[]
): boolean => {
  const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`;

  return allowedTypes.some((type) =>
    type.startsWith('.')
      ? type.toLowerCase() === fileExtension
      : file.type === type
  );
};

/**
 * Escape HTML special characters to prevent XSS
 * @param str - The string to escape
 * @returns Escaped string safe for HTML
 * @example
 * escapeHtml('<script>alert("xss")</script>')
 * // "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
 */
export const escapeHtml = (str: string): string => {
  const htmlEscapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#x2F;',
  };

  return str.replace(/[&<>"'/]/g, (char) => htmlEscapeMap[char]);
};

/**
 * Generate a random string (useful for IDs, tokens, etc.)
 * @param length - Length of the random string (default: 16)
 * @param charset - Character set to use (default: alphanumeric)
 * @returns Random string
 * @example
 * generateRandomString() // "a1b2c3d4e5f6g7h8"
 * generateRandomString(8) // "x9y8z7w6"
 * generateRandomString(10, 'ABCDEF0123456789') // "A1B2C3D4E5"
 */
export const generateRandomString = (
  length: number = 16,
  charset: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
): string => {
  let result = '';
  const charsetLength = charset.length;

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charsetLength);
    result += charset[randomIndex];
  }

  return result;
};

/**
 * Check if a string contains potentially malicious patterns
 * @param input - The input string to check
 * @returns True if input appears safe, false if suspicious
 * @example
 * isSafeInput('Hello World') // true
 * isSafeInput('<script>alert("xss")</script>') // false
 */
export const isSafeInput = (input: string): boolean => {
  // Check for common XSS patterns
  const dangerousPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi, // onclick, onerror, etc.
    /<iframe/gi,
    /<object/gi,
    /<embed/gi,
  ];

  return !dangerousPatterns.some((pattern) => pattern.test(input));
};
