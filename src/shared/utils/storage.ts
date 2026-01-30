/**
 * Storage type enum
 */
export enum StorageType {
  Local = 'localStorage',
  Session = 'sessionStorage',
}

/**
 * Get the appropriate storage object
 */
const getStorage = (type: StorageType): Storage => {
  return type === StorageType.Local ? localStorage : sessionStorage;
};

/**
 * Set an item in storage with JSON serialization
 * @param key - The storage key
 * @param value - The value to store (will be JSON serialized)
 * @param type - Storage type (default: localStorage)
 * @example
 * setItem('user', { name: 'John', age: 30 })
 * setItem('token', 'abc123', StorageType.Session)
 */
export const setItem = <T>(
  key: string,
  value: T,
  type: StorageType = StorageType.Local
): void => {
  try {
    const storage = getStorage(type);
    const serializedValue = JSON.stringify(value);
    storage.setItem(key, serializedValue);
  } catch (error) {
    console.error(`Error setting item in ${type}:`, error);
  }
};

/**
 * Get an item from storage with JSON deserialization
 * @param key - The storage key
 * @param defaultValue - Default value if key doesn't exist
 * @param type - Storage type (default: localStorage)
 * @returns The stored value or default value
 * @example
 * const user = getItem<User>('user', null)
 * const theme = getItem<string>('theme', 'light', StorageType.Session)
 */
export const getItem = <T>(
  key: string,
  defaultValue: T,
  type: StorageType = StorageType.Local
): T => {
  try {
    const storage = getStorage(type);
    const item = storage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error getting item from ${type}:`, error);
    return defaultValue;
  }
};

/**
 * Remove an item from storage
 * @param key - The storage key to remove
 * @param type - Storage type (default: localStorage)
 * @example
 * removeItem('user')
 * removeItem('token', StorageType.Session)
 */
export const removeItem = (
  key: string,
  type: StorageType = StorageType.Local
): void => {
  try {
    const storage = getStorage(type);
    storage.removeItem(key);
  } catch (error) {
    console.error(`Error removing item from ${type}:`, error);
  }
};

/**
 * Clear all items from storage
 * @param type - Storage type (default: localStorage)
 * @example
 * clear() // Clear localStorage
 * clear(StorageType.Session) // Clear sessionStorage
 */
export const clear = (type: StorageType = StorageType.Local): void => {
  try {
    const storage = getStorage(type);
    storage.clear();
  } catch (error) {
    console.error(`Error clearing ${type}:`, error);
  }
};

/**
 * Check if a key exists in storage
 * @param key - The storage key to check
 * @param type - Storage type (default: localStorage)
 * @returns True if key exists, false otherwise
 * @example
 * hasItem('user') // true or false
 */
export const hasItem = (
  key: string,
  type: StorageType = StorageType.Local
): boolean => {
  try {
    const storage = getStorage(type);
    return storage.getItem(key) !== null;
  } catch (error) {
    console.error(`Error checking item in ${type}:`, error);
    return false;
  }
};

/**
 * Get all keys from storage
 * @param type - Storage type (default: localStorage)
 * @returns Array of all storage keys
 * @example
 * getAllKeys() // ['user', 'theme', 'settings']
 */
export const getAllKeys = (type: StorageType = StorageType.Local): string[] => {
  try {
    const storage = getStorage(type);
    return Object.keys(storage);
  } catch (error) {
    console.error(`Error getting keys from ${type}:`, error);
    return [];
  }
};
