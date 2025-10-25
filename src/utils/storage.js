export const saveToLocalStorage = (key, data, userId = null) => {
  try {
    const storageKey = userId ? `${userId}_${key}` : key
    localStorage.setItem(storageKey, JSON.stringify(data))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export const loadFromLocalStorage = (key, userId = null) => {
  try {
    const storageKey = userId ? `${userId}_${key}` : key
    const data = localStorage.getItem(storageKey)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error('Error loading from localStorage:', error)
    return null
  }
}
