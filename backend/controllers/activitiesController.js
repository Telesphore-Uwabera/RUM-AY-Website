import Event from '../models/Event.js';
import User from '../models/User.js';
import Registration from '../models/Registration.js';
import Book from '../models/Book.js';
import Announcement from '../models/Announcement.js';
import Devotion from '../models/Devotion.js';
import Contact from '../models/Contact.js';

// Build a user-friendly display name from available fields
const getDisplayName = (person) => {
  try {
    if (!person) return 'System';
    // Prefer unified name field if present
    if (person.name && typeof person.name === 'string' && person.name.trim().length > 0) return person.name.trim();
    const fullName = [person.firstName, person.lastName].filter(Boolean).join(' ').trim();
    if (fullName) return fullName;
    if (person.name && typeof person.name === 'string' && person.name.trim().length > 0) return person.name;
    if (person.username && typeof person.username === 'string' && person.username.trim().length > 0) return person.username;
    if (person.email && typeof person.email === 'string' && person.email.trim().length > 0) return person.email;
    return 'User';
  } catch (error) {
    console.error('Error in getDisplayName:', error, 'person:', person);
    return 'User';
  }
};
// Get recent activities (last 7 days)
export const getRecentActivities = async (req, res) => {
  try {
    console.log('getRecentActivities called');
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    console.log('sevenDaysAgo:', sevenDaysAgo);

    // Get activities from different sources
    console.log('Fetching activities from database...');
    const [
      recentEvents,
      recentUsers,
      recentRegistrations,
      recentBooks,
      recentAnnouncements,
      recentDevotions,
      recentContacts
    ] = await Promise.all([
      // Recent events created
      Event.find({ 
        createdAt: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(10),

      // Recent user registrations
      User.find({ 
        createdAt: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .sort({ createdAt: -1 })
        .limit(10),

      // Recent event registrations
      Registration.find({ 
        registrationDate: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .populate('event', 'title')
        .populate('user', 'name email')
        .sort({ registrationDate: -1 })
        .limit(10),

      // Recent books added
      Book.find({ 
        createdAt: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .populate('uploadedBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(10),

      // Recent announcements
      Announcement.find({ 
        createdAt: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(10),

      // Recent devotions
      Devotion.find({ 
        createdAt: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(10),

      // Recent contacts
      Contact.find({ 
        createdAt: { $gte: sevenDaysAgo },
        isActive: true 
      })
        .sort({ createdAt: -1 })
        .limit(10)
    ]);

    console.log('Database query results:');
    console.log('Events:', recentEvents.length);
    console.log('Users:', recentUsers.length);
    console.log('Registrations:', recentRegistrations.length);
    console.log('Books:', recentBooks.length);
    console.log('Announcements:', recentAnnouncements.length);
    console.log('Devotions:', recentDevotions.length);
    console.log('Contacts:', recentContacts.length);

    // Format activities with timestamps and types
    const activities = [];

    // Add events
    try {
      recentEvents.forEach(event => {
        // Skip if event is null
        if (!event) {
          return;
        }
        
        activities.push({
          id: event._id,
          type: 'event_created',
          title: 'Event Created',
          description: `"${event.title}" event was created`,
          user: getDisplayName(event.createdBy),
          timestamp: event.createdAt,
          icon: 'calendar',
          color: 'blue',
          metadata: {
            eventId: event._id,
            eventTitle: event.title
          }
        });
      });
    } catch (error) {
      console.error('Error processing events:', error);
      throw error;
    }

    // Add user registrations
    recentUsers.forEach(user => {
      // Skip if user is null
      if (!user) {
        return;
      }
      
      activities.push({
        id: user._id,
        type: 'user_registered',
        title: 'User Registered',
        description: `${getDisplayName(user)} joined the platform`,
        user: getDisplayName(user),
        timestamp: user.createdAt,
        icon: 'user',
        color: 'green',
        metadata: {
          userId: user._id,
          userName: getDisplayName(user)
        }
      });
    });

    // Add event registrations
    recentRegistrations.forEach(registration => {
      // Skip if event or user is null (populate failed)
      if (!registration.event || !registration.user) {
        return;
      }
      
      activities.push({
        id: registration._id,
        type: 'event_registration',
        title: 'Event Registration',
        description: `${getDisplayName(registration.user)} registered for "${registration.event.title}"`,
        user: getDisplayName(registration.user),
        timestamp: registration.registrationDate,
        icon: 'ticket',
        color: 'purple',
        metadata: {
          registrationId: registration._id,
          eventId: registration.event._id,
          eventTitle: registration.event.title,
          userId: registration.user._id,
          userName: getDisplayName(registration.user)
        }
      });
    });

    // Add books
    recentBooks.forEach(book => {
      // Skip if book is null
      if (!book) {
        return;
      }
      
      activities.push({
        id: book._id,
        type: 'book_added',
        title: 'Book Added',
        description: `"${book.title}" was added to the library`,
        user: getDisplayName(book.uploadedBy),
        timestamp: book.createdAt,
        icon: 'book',
        color: 'indigo',
        metadata: {
          bookId: book._id,
          bookTitle: book.title
        }
      });
    });

    // Add announcements
    recentAnnouncements.forEach(announcement => {
      // Skip if announcement is null
      if (!announcement) {
        return;
      }
      
      activities.push({
        id: announcement._id,
        type: 'announcement_created',
        title: 'Announcement Created',
        description: `"${announcement.title}" announcement was published`,
        user: getDisplayName(announcement.createdBy),
        timestamp: announcement.createdAt,
        icon: 'megaphone',
        color: 'orange',
        metadata: {
          announcementId: announcement._id,
          announcementTitle: announcement.title
        }
      });
    });

    // Add devotions
    recentDevotions.forEach(devotion => {
      // Skip if devotion is null
      if (!devotion) {
        return;
      }
      
      activities.push({
        id: devotion._id,
        type: 'devotion_created',
        title: 'Devotion Created',
        description: `"${devotion.title}" devotion was published`,
        user: getDisplayName(devotion.createdBy),
        timestamp: devotion.createdAt,
        icon: 'heart',
        color: 'pink',
        metadata: {
          devotionId: devotion._id,
          devotionTitle: devotion.title
        }
      });
    });

    // Add contacts
    recentContacts.forEach(contact => {
      // Skip if contact is null
      if (!contact) {
        return;
      }
      
      activities.push({
        id: contact._id,
        type: 'contact_received',
        title: 'Contact Form Submitted',
        description: `New message from ${contact.name || contact.email || 'Contact'}`,
        user: contact.name || contact.email || 'Contact',
        timestamp: contact.createdAt,
        icon: 'mail',
        color: 'gray',
        metadata: {
          contactId: contact._id,
          contactName: contact.name,
          contactEmail: contact.email
        }
      });
    });

    // Sort all activities by timestamp (most recent first)
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Limit to 20 most recent activities
    const recentActivities = activities.slice(0, 20);

    res.json({
      success: true,
      data: recentActivities,
      total: recentActivities.length,
      period: '7 days'
    });

  } catch (error) {
    console.error('Error fetching recent activities:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recent activities',
      error: error.message
    });
  }
};

// Get activities by date range
export const getActivitiesByDateRange = async (req, res) => {
  try {
    const { startDate, endDate, limit = 50 } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Start date and end date are required'
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // Similar logic to getRecentActivities but with custom date range
    const [
      events,
      users,
      registrations,
      books,
      announcements,
      devotions,
      contacts
    ] = await Promise.all([
      Event.find({ 
        createdAt: { $gte: start, $lte: end },
        isActive: true 
      })
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit)),

      User.find({ 
        createdAt: { $gte: start, $lte: end },
        isActive: true 
      })
        .sort({ createdAt: -1 })
        .limit(parseInt(limit)),

      Registration.find({ 
        registrationDate: { $gte: start, $lte: end },
        isActive: true 
      })
        .populate('event', 'title')
        .populate('user', 'name email')
        .sort({ registrationDate: -1 })
        .limit(parseInt(limit)),

      Book.find({ 
        createdAt: { $gte: start, $lte: end },
        isActive: true 
      })
        .populate('uploadedBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit)),

      Announcement.find({ 
        createdAt: { $gte: start, $lte: end },
        isActive: true 
      })
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit)),

      Devotion.find({ 
        createdAt: { $gte: start, $lte: end },
        isActive: true 
      })
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit)),

      Contact.find({ 
        createdAt: { $gte: start, $lte: end },
        isActive: true 
      })
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
    ]);

    // Format activities (same logic as getRecentActivities)
    const activities = [];

    // Add events
    events.forEach(event => {
      // Skip if event is null
      if (!event) {
        return;
      }
      
      activities.push({
        id: event._id,
        type: 'event_created',
        title: 'Event Created',
        description: `"${event.title}" event was created`,
        user: getDisplayName(event.createdBy),
        timestamp: event.createdAt,
        icon: 'calendar',
        color: 'blue',
        metadata: {
          eventId: event._id,
          eventTitle: event.title
        }
      });
    });

    // Add user registrations
    users.forEach(user => {
      // Skip if user is null
      if (!user) {
        return;
      }
      
      activities.push({
        id: user._id,
        type: 'user_registered',
        title: 'User Registered',
        description: `${getDisplayName(user)} joined the platform`,
        user: getDisplayName(user),
        timestamp: user.createdAt,
        icon: 'user',
        color: 'green',
        metadata: {
          userId: user._id,
          userName: getDisplayName(user)
        }
      });
    });

    // Add event registrations
    registrations.forEach(registration => {
      // Skip if event or user is null (populate failed)
      if (!registration.event || !registration.user) {
        return;
      }
      
      activities.push({
        id: registration._id,
        type: 'event_registration',
        title: 'Event Registration',
        description: `${getDisplayName(registration.user)} registered for "${registration.event.title}"`,
        user: getDisplayName(registration.user),
        timestamp: registration.registrationDate,
        icon: 'ticket',
        color: 'purple',
        metadata: {
          registrationId: registration._id,
          eventId: registration.event._id,
          eventTitle: registration.event.title,
          userId: registration.user._id,
          userName: getDisplayName(registration.user)
        }
      });
    });

    // Add books
    books.forEach(book => {
      // Skip if book is null
      if (!book) {
        return;
      }
      
      activities.push({
        id: book._id,
        type: 'book_added',
        title: 'Book Added',
        description: `"${book.title}" was added to the library`,
        user: getDisplayName(book.uploadedBy),
        timestamp: book.createdAt,
        icon: 'book',
        color: 'indigo',
        metadata: {
          bookId: book._id,
          bookTitle: book.title
        }
      });
    });

    // Add announcements
    announcements.forEach(announcement => {
      // Skip if announcement is null
      if (!announcement) {
        return;
      }
      
      activities.push({
        id: announcement._id,
        type: 'announcement_created',
        title: 'Announcement Created',
        description: `"${announcement.title}" announcement was published`,
        user: getDisplayName(announcement.createdBy),
        timestamp: announcement.createdAt,
        icon: 'megaphone',
        color: 'orange',
        metadata: {
          announcementId: announcement._id,
          announcementTitle: announcement.title
        }
      });
    });

    // Add devotions
    devotions.forEach(devotion => {
      // Skip if devotion is null
      if (!devotion) {
        return;
      }
      
      activities.push({
        id: devotion._id,
        type: 'devotion_created',
        title: 'Devotion Created',
        description: `"${devotion.title}" devotion was published`,
        user: getDisplayName(devotion.createdBy),
        timestamp: devotion.createdAt,
        icon: 'heart',
        color: 'pink',
        metadata: {
          devotionId: devotion._id,
          devotionTitle: devotion.title
        }
      });
    });

    // Add contacts
    contacts.forEach(contact => {
      // Skip if contact is null
      if (!contact) {
        return;
      }
      
      activities.push({
        id: contact._id,
        type: 'contact_received',
        title: 'Contact Form Submitted',
        description: `New message from ${contact.name || contact.email || 'Contact'}`,
        user: contact.name || contact.email || 'Contact',
        timestamp: contact.createdAt,
        icon: 'mail',
        color: 'gray',
        metadata: {
          contactId: contact._id,
          contactName: contact.name,
          contactEmail: contact.email
        }
      });
    });

    // Sort all activities by timestamp (most recent first)
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json({
      success: true,
      data: activities,
      total: activities.length,
      period: `${startDate} to ${endDate}`
    });

  } catch (error) {
    console.error('Error fetching activities by date range:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch activities by date range',
      error: error.message
    });
  }
};
