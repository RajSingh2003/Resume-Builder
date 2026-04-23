/**
 * Format a date string for display
 */
export const formatDate = (dateStr, options = {}) => {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...options,
    })
  } catch {
    return dateStr
  }
}

/**
 * Truncate text to a given length
 */
export const truncate = (text, maxLength = 100) => {
  if (!text) return ''
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text
}

/**
 * Capitalize first letter of each word
 */
export const titleCase = (str) => {
  if (!str) return ''
  return str.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
}

/**
 * Generate a unique ID
 */
export const generateId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

/**
 * Deep clone an object
 */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj))

/**
 * Debounce a function
 */
export const debounce = (fn, delay) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Check if an object is empty
 */
export const isEmpty = (obj) => !obj || Object.keys(obj).length === 0

/**
 * Get initials from a name
 */
export const getInitials = (name = '') => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Template accent colour map
 */
export const TEMPLATE_ACCENT_COLORS = {
  modern: '#2563eb',
  classic: '#334155',
  minimal: '#7c3aed',
  creative: '#db2777',
  executive: '#d97706',
}
