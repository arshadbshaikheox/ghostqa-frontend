/**
 * Build a query string from an object of parameters
 * @param params - Object containing query parameters
 * @param encodeValues - Whether to URL encode values (default: true)
 * @returns Query string (without leading '?')
 * @example
 * buildQueryString({ page: 1, limit: 10, search: 'test' })
 * // "page=1&limit=10&search=test"
 * buildQueryString({ name: 'John Doe', city: 'New York' })
 * // "name=John%20Doe&city=New%20York"
 */
export const buildQueryString = (
  params: Record<string, any>,
  encodeValues: boolean = true
): string => {
  const queryParts: string[] = [];

  for (const [key, value] of Object.entries(params)) {
    // Skip null, undefined, and empty string values
    if (value === null || value === undefined || value === '') {
      continue;
    }

    const encodedKey = encodeURIComponent(key);
    let encodedValue: string;

    // Handle arrays
    if (Array.isArray(value)) {
      value.forEach((item) => {
        const itemValue = encodeValues ? encodeURIComponent(item) : item;
        queryParts.push(`${encodedKey}[]=${itemValue}`);
      });
      continue;
    }

    // Handle objects (convert to JSON string)
    if (typeof value === 'object') {
      encodedValue = encodeValues
        ? encodeURIComponent(JSON.stringify(value))
        : JSON.stringify(value);
    } else {
      encodedValue = encodeValues ? encodeURIComponent(String(value)) : String(value);
    }

    queryParts.push(`${encodedKey}=${encodedValue}`);
  }

  return queryParts.join('&');
};

/**
 * Parse a query string into an object
 * @param search - Query string (with or without leading '?')
 * @param decodeValues - Whether to decode URL encoded values (default: true)
 * @returns Object containing parsed parameters
 * @example
 * parseQueryString('?page=1&limit=10&search=test')
 * // { page: '1', limit: '10', search: 'test' }
 * parseQueryString('name=John%20Doe&city=New%20York')
 * // { name: 'John Doe', city: 'New York' }
 */
export const parseQueryString = (
  search: string,
  decodeValues: boolean = true
): Record<string, string | string[]> => {
  const params: Record<string, string | string[]> = {};

  // Remove leading '?' if present
  const queryString = search.startsWith('?') ? search.slice(1) : search;

  if (!queryString) {
    return params;
  }

  const pairs = queryString.split('&');

  for (const pair of pairs) {
    const [key, value] = pair.split('=');
    if (!key) continue;

    const decodedKey = decodeURIComponent(key);
    const decodedValue = value
      ? decodeValues
        ? decodeURIComponent(value)
        : value
      : '';

    // Handle array parameters (key[])
    if (decodedKey.endsWith('[]')) {
      const arrayKey = decodedKey.slice(0, -2);
      if (!params[arrayKey]) {
        params[arrayKey] = [];
      }
      (params[arrayKey] as string[]).push(decodedValue);
    } else {
      params[decodedKey] = decodedValue;
    }
  }

  return params;
};

/**
 * Build a complete API URL with endpoint and query parameters
 * @param baseUrl - Base URL of the API
 * @param endpoint - API endpoint path
 * @param params - Optional query parameters
 * @returns Complete URL string
 * @example
 * buildApiUrl('https://api.example.com', '/users', { page: 1, limit: 10 })
 * // "https://api.example.com/users?page=1&limit=10"
 * buildApiUrl('https://api.example.com/', 'posts/123')
 * // "https://api.example.com/posts/123"
 */
export const buildApiUrl = (
  baseUrl: string,
  endpoint: string,
  params?: Record<string, any>
): string => {
  // Ensure baseUrl doesn't end with slash and endpoint starts without slash
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedEndpoint = endpoint.startsWith('/')
    ? endpoint
    : `/${endpoint}`;

  const url = `${normalizedBase}${normalizedEndpoint}`;

  if (!params || Object.keys(params).length === 0) {
    return url;
  }

  const queryString = buildQueryString(params);
  return queryString ? `${url}?${queryString}` : url;
};

/**
 * Add or update query parameters in a URL
 * @param url - The URL to modify
 * @param params - Parameters to add or update
 * @returns Modified URL string
 * @example
 * addQueryParams('https://example.com/page', { search: 'test', page: 1 })
 * // "https://example.com/page?search=test&page=1"
 * addQueryParams('https://example.com/page?existing=value', { new: 'param' })
 * // "https://example.com/page?existing=value&new=param"
 */
export const addQueryParams = (
  url: string,
  params: Record<string, any>
): string => {
  try {
    const urlObj = new URL(url);

    for (const [key, value] of Object.entries(params)) {
      if (value === null || value === undefined || value === '') {
        urlObj.searchParams.delete(key);
      } else if (Array.isArray(value)) {
        urlObj.searchParams.delete(key);
        value.forEach((item) => urlObj.searchParams.append(key, String(item)));
      } else {
        urlObj.searchParams.set(key, String(value));
      }
    }

    return urlObj.toString();
  } catch (error) {
    console.error('Invalid URL:', error);
    return url;
  }
};

/**
 * Remove query parameters from a URL
 * @param url - The URL to modify
 * @param paramsToRemove - Array of parameter names to remove
 * @returns Modified URL string
 * @example
 * removeQueryParams('https://example.com/page?search=test&page=1', ['page'])
 * // "https://example.com/page?search=test"
 */
export const removeQueryParams = (
  url: string,
  paramsToRemove: string[]
): string => {
  try {
    const urlObj = new URL(url);

    paramsToRemove.forEach((param) => {
      urlObj.searchParams.delete(param);
    });

    return urlObj.toString();
  } catch (error) {
    console.error('Invalid URL:', error);
    return url;
  }
};

/**
 * Get a specific query parameter value from a URL
 * @param url - The URL to parse
 * @param paramName - Name of the parameter to get
 * @returns Parameter value or null if not found
 * @example
 * getQueryParam('https://example.com/page?search=test&page=1', 'page')
 * // "1"
 */
export const getQueryParam = (
  url: string,
  paramName: string
): string | null => {
  try {
    const urlObj = new URL(url);
    return urlObj.searchParams.get(paramName);
  } catch (error) {
    console.error('Invalid URL:', error);
    return null;
  }
};
