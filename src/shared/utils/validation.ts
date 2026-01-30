/**
 * Validation result type
 */
export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate if a string is a valid email address
 * @param email - The email string to validate
 * @returns Validation result
 * @example
 * isEmail('test@example.com') // { isValid: true }
 * isEmail('invalid-email') // { isValid: false, error: 'Invalid email format' }
 */
export const isEmail = (email: string): ValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(email);
  return {
    isValid,
    error: isValid ? undefined : 'Invalid email format',
  };
};

/**
 * Validate if a value is not empty
 * @param value - The value to validate
 * @param fieldName - Optional field name for error message
 * @returns Validation result
 * @example
 * isRequired('test') // { isValid: true }
 * isRequired('', 'Username') // { isValid: false, error: 'Username is required' }
 */
export const isRequired = (
  value: string | number | null | undefined,
  fieldName: string = 'This field'
): ValidationResult => {
  const isValid =
    value !== null &&
    value !== undefined &&
    value !== '' &&
    (typeof value === 'string' ? value.trim() !== '' : true);
  return {
    isValid,
    error: isValid ? undefined : `${fieldName} is required`,
  };
};

/**
 * Validate if a string meets minimum length requirement
 * @param value - The string to validate
 * @param length - Minimum length required
 * @param fieldName - Optional field name for error message
 * @returns Validation result
 * @example
 * minLength('password123', 8) // { isValid: true }
 * minLength('pass', 8, 'Password') // { isValid: false, error: 'Password must be at least 8 characters' }
 */
export const minLength = (
  value: string,
  length: number,
  fieldName: string = 'This field'
): ValidationResult => {
  const isValid = value.length >= length;
  return {
    isValid,
    error: isValid
      ? undefined
      : `${fieldName} must be at least ${length} characters`,
  };
};

/**
 * Validate if a string does not exceed maximum length
 * @param value - The string to validate
 * @param length - Maximum length allowed
 * @param fieldName - Optional field name for error message
 * @returns Validation result
 * @example
 * maxLength('test', 10) // { isValid: true }
 * maxLength('very long text', 5, 'Name') // { isValid: false, error: 'Name must not exceed 5 characters' }
 */
export const maxLength = (
  value: string,
  length: number,
  fieldName: string = 'This field'
): ValidationResult => {
  const isValid = value.length <= length;
  return {
    isValid,
    error: isValid
      ? undefined
      : `${fieldName} must not exceed ${length} characters`,
  };
};

/**
 * Validate if a string is a valid URL
 * @param url - The URL string to validate
 * @returns Validation result
 * @example
 * isUrl('https://example.com') // { isValid: true }
 * isUrl('not-a-url') // { isValid: false, error: 'Invalid URL format' }
 */
export const isUrl = (url: string): ValidationResult => {
  try {
    new URL(url);
    return { isValid: true };
  } catch {
    return {
      isValid: false,
      error: 'Invalid URL format',
    };
  }
};

/**
 * Validate if a value is a positive number
 * @param value - The value to validate
 * @param fieldName - Optional field name for error message
 * @returns Validation result
 * @example
 * isPositiveNumber(42) // { isValid: true }
 * isPositiveNumber(-5, 'Price') // { isValid: false, error: 'Price must be a positive number' }
 */
export const isPositiveNumber = (
  value: number | string,
  fieldName: string = 'This field'
): ValidationResult => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  const isValid = !isNaN(num) && num > 0;
  return {
    isValid,
    error: isValid ? undefined : `${fieldName} must be a positive number`,
  };
};

/**
 * Validate file type against allowed types
 * @param file - The file to validate
 * @param allowedTypes - Array of allowed MIME types or extensions
 * @returns Validation result
 * @example
 * fileTypeValidator(pdfFile, ['application/pdf', '.pdf']) // { isValid: true }
 * fileTypeValidator(txtFile, ['image/png', 'image/jpeg']) // { isValid: false, error: '...' }
 */
export const fileTypeValidator = (
  file: File,
  allowedTypes: string[]
): ValidationResult => {
  const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`;
  const isValid =
    allowedTypes.some((type) =>
      type.startsWith('.')
        ? type.toLowerCase() === fileExtension
        : file.type === type
    );

  return {
    isValid,
    error: isValid
      ? undefined
      : `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`,
  };
};

/**
 * Validate file size against maximum size
 * @param file - The file to validate
 * @param maxSizeMB - Maximum size in megabytes
 * @returns Validation result
 * @example
 * fileSizeValidator(smallFile, 5) // { isValid: true }
 * fileSizeValidator(largeFile, 5) // { isValid: false, error: 'File size must not exceed 5 MB' }
 */
export const fileSizeValidator = (
  file: File,
  maxSizeMB: number
): ValidationResult => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  const isValid = file.size <= maxSizeBytes;
  return {
    isValid,
    error: isValid
      ? undefined
      : `File size must not exceed ${maxSizeMB} MB`,
  };
};
