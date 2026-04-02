// src/services/notificationApi.js
// Fetches real-time road damage reports from the Flask backend.

// const BASE_URL = "http://127.0.0.1:5000";
const API_URL = import.meta.env.VITE_API_URL;

/**
 * Fetch all notifications sorted by priority (HIGH first) and timestamp.
 * @returns {Promise<Array>} Array of report objects
 */
export async function fetchNotifications() {
  const response = await fetch(`${BASE_URL}/notifications`);

  if (!response.ok) {
    throw new Error(`Failed to fetch notifications: ${response.statusText}`);
  }

  return response.json();
}
