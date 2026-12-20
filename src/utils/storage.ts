export const saveData = <T,>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Unable to save data:", error);
  }
};

export const getData = <T,>(key: string): T | null => {
  try {
    const data = localStorage.getItem(key);

    return data ? (JSON.parse(data) as T) : null;
  } catch (error) {
    console.error("Unable to retrieve data:", error);
    return null;
  }
};

export const removeData = (key: string): void => {
  localStorage.removeItem(key);
};

export const clearData = (): void => {
  localStorage.clear();
};