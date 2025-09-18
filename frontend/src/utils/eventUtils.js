// Utility functions for event handling

/**
 * Check if an event is past (ended)
 * @param {Object} event - Event object with startDate and endDate
 * @returns {boolean} - True if event is past
 */
export const isEventPast = (event) => {
  if (!event) return false;
  
  const now = new Date();
  const eventEndDate = event.endDate ? new Date(event.endDate) : new Date(event.startDate);
  
  // Add 1 day to end date to account for events that end at midnight
  eventEndDate.setDate(eventEndDate.getDate() + 1);
  
  return eventEndDate < now;
};

/**
 * Check if an event is ongoing (started but not ended)
 * @param {Object} event - Event object with startDate and endDate
 * @returns {boolean} - True if event is ongoing
 */
export const isEventOngoing = (event) => {
  if (!event) return false;
  
  const now = new Date();
  const eventStartDate = new Date(event.startDate);
  const eventEndDate = event.endDate ? new Date(event.endDate) : new Date(event.startDate);
  
  // Add 1 day to end date to account for events that end at midnight
  eventEndDate.setDate(eventEndDate.getDate() + 1);
  
  return eventStartDate <= now && eventEndDate > now;
};

/**
 * Check if an event is upcoming (not started yet)
 * @param {Object} event - Event object with startDate
 * @returns {boolean} - True if event is upcoming
 */
export const isEventUpcoming = (event) => {
  if (!event) return false;
  
  const now = new Date();
  const eventStartDate = new Date(event.startDate);
  
  return eventStartDate > now;
};

/**
 * Check if an event can be registered for (ongoing or upcoming and requires registration)
 * @param {Object} event - Event object with startDate, endDate, and requiresRegistration
 * @returns {boolean} - True if registration is allowed
 */
export const canRegisterForEvent = (event) => {
  // Check if event requires registration
  if (event.requiresRegistration === false) {
    return false;
  }
  
  // Check if event is ongoing or upcoming
  return isEventOngoing(event) || isEventUpcoming(event);
};

/**
 * Get event status text
 * @param {Object} event - Event object with startDate and endDate
 * @returns {string} - Status text
 */
export const getEventStatus = (event) => {
  if (isEventPast(event)) return 'Past';
  if (isEventOngoing(event)) return 'Ongoing';
  if (isEventUpcoming(event)) return 'Upcoming';
  return 'Unknown';
};

/**
 * Get event status color class
 * @param {Object} event - Event object with startDate and endDate
 * @returns {string} - CSS class for status color
 */
export const getEventStatusColor = (event) => {
  if (isEventPast(event)) return 'bg-gray-500';
  if (isEventOngoing(event)) return 'bg-green-500';
  if (isEventUpcoming(event)) return 'bg-blue-500';
  return 'bg-gray-500';
};
