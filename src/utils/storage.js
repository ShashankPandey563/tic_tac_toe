export function loadFromStorage(key, fallbackValue) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallbackValue
  } catch {
    return fallbackValue
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore storage errors
  }
}