import React, { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  MagnifyingGlassIcon,
  CalendarIcon,
  MapPinIcon,
  UsersIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../services/api';

const EventsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    shortDescription: '',
    eventType: 'Camp',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    location: {
      name: '',
      address: '',
      city: ''
    },
    organizer: {
      name: '',
      email: '',
      phone: ''
    },
    requiresRegistration: true,
    capacity: '',
    registrationFee: {
      amount: 0,
      currency: 'RWF'
    },
    requirements: [],
    tags: [],
    targetAudience: 'All Youth',
    isOnline: false,
    onlineLink: '',
    isFeatured: false,
    status: 'Draft',
    images: []
  });
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  // Handle image upload
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(files);
    
    // Create previews
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  // Remove image
  const removeImage = (index) => {
    const newFiles = imageFiles.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImageFiles(newFiles);
    setImagePreviews(newPreviews);
  };

  // Real events data - fetched from API
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch events from API
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await adminApiService.getAllEvents();
      if (response.success) {
        setEvents(response.data);
      } else {
        setError('Failed to fetch events');
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || event.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleAddEvent = async () => {
    if (newEvent.title && newEvent.description && newEvent.startDate && newEvent.startTime && newEvent.location?.name) {
      try {
        setLoading(true);
        
        // Prepare form data for file upload
        const formData = new FormData();
        formData.append('title', newEvent.title);
        formData.append('description', newEvent.description);
        formData.append('shortDescription', newEvent.shortDescription || newEvent.description.substring(0, 100));
        formData.append('eventType', newEvent.eventType);
        formData.append('startDate', newEvent.startDate);
        formData.append('endDate', newEvent.endDate || newEvent.startDate);
        formData.append('startTime', newEvent.startTime);
        formData.append('endTime', newEvent.endTime || newEvent.startTime);
        
        // Location fields
        formData.append('location[name]', newEvent.location.name);
        formData.append('location[address]', newEvent.location.address);
        formData.append('location[city]', newEvent.location.city);
        
        // Organizer fields
        formData.append('organizer[name]', newEvent.organizer.name);
        formData.append('organizer[email]', newEvent.organizer.email);
        formData.append('organizer[phone]', newEvent.organizer.phone || '');
        
        formData.append('requiresRegistration', newEvent.requiresRegistration);
        formData.append('capacity', newEvent.capacity || newEvent.maxParticipants || '');
        formData.append('registrationFee[amount]', newEvent.registrationFee.amount);
        formData.append('registrationFee[currency]', newEvent.registrationFee.currency);
        formData.append('targetAudience', newEvent.targetAudience);
        formData.append('isOnline', newEvent.isOnline);
        formData.append('onlineLink', newEvent.onlineLink || '');
        formData.append('isFeatured', newEvent.isFeatured);
        formData.append('status', newEvent.status);
        
        // Append image files
        imageFiles.forEach((file, index) => {
          formData.append('images', file);
        });

        const response = await adminApiService.createEvent(formData);
        
        if (response.success) {
          // Refresh events list
          await fetchEvents();
          setNewEvent({
            title: '',
            description: '',
            shortDescription: '',
            eventType: 'Camp',
            startDate: '',
            endDate: '',
            startTime: '',
            endTime: '',
            location: {
              name: '',
              address: '',
              city: ''
            },
            organizer: {
              name: '',
              email: '',
              phone: ''
            },
            requiresRegistration: true,
            capacity: '',
            registrationFee: {
              amount: 0,
              currency: 'RWF'
            },
            requirements: [],
            tags: [],
            targetAudience: 'All Youth',
            isOnline: false,
            onlineLink: '',
            isFeatured: false,
            status: 'Draft',
            images: []
          });
          setImageFiles([]);
          setImagePreviews([]);
          setShowAddModal(false);
        } else {
          setError('Failed to create event: ' + response.message);
        }
      } catch (err) {
        console.error('Error creating event:', err);
        setError('Failed to create event');
      } finally {
        setLoading(false);
      }
    } else {
      setError('Please fill in all required fields');
    }
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    const formatDateInput = (value) => {
      if (!value) return '';
      try {
        const d = new Date(value);
        if (isNaN(d.getTime())) return typeof value === 'string' ? value.split('T')[0] : '';
        return d.toISOString().split('T')[0];
      } catch {
        return '';
      }
    };
    const formatTimeInput = (value) => {
      if (!value) return '';
      if (typeof value === 'string' && /am|pm/i.test(value)) {
        // Convert "hh:mm AM/PM" to 24h HH:MM
        const match = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
        if (match) {
          let hh = parseInt(match[1], 10);
          const mm = match[2];
          const ampm = match[3].toUpperCase();
          if (ampm === 'PM' && hh < 12) hh += 12;
          if (ampm === 'AM' && hh === 12) hh = 0;
          return `${String(hh).padStart(2, '0')}:${mm}`;
        }
      }
      // If includes seconds, trim
      if (typeof value === 'string' && value.length >= 5) return value.slice(0,5);
      return value;
    };
    const safeLocation = typeof event.location === 'string'
      ? { name: event.location, address: event.location, city: '' }
      : (event.location || { name: '', address: '', city: '' });
    const safeOrganizer = typeof event.organizer === 'object' && event.organizer !== null
      ? { name: event.organizer.name || '', email: event.organizer.email || '', phone: event.organizer.phone || '' }
      : { name: '', email: '', phone: '' };
    const safeRegFee = typeof event.registrationFee === 'object' && event.registrationFee !== null
      ? { amount: event.registrationFee.amount || 0, currency: event.registrationFee.currency || 'RWF' }
      : { amount: 0, currency: 'RWF' };

    setNewEvent({
      title: event.title || '',
      description: event.description || '',
      shortDescription: event.shortDescription || (event.description || '').slice(0, 100),
      eventType: event.eventType || 'Camp',
      startDate: formatDateInput(event.startDate || event.date || ''),
      endDate: formatDateInput(event.endDate || event.startDate || event.date || ''),
      startTime: formatTimeInput(event.startTime || event.time || ''),
      endTime: formatTimeInput(event.endTime || event.startTime || event.time || ''),
      location: safeLocation,
      organizer: safeOrganizer,
      capacity: event.capacity || event.maxParticipants || '',
      registrationFee: safeRegFee,
      requirements: event.requirements || [],
      tags: event.tags || [],
      targetAudience: event.targetAudience || 'All Youth',
      isOnline: !!event.isOnline,
      onlineLink: event.onlineLink || '',
      isFeatured: !!event.isFeatured,
      status: event.status || 'Draft',
      images: event.images || []
    });
    setShowAddModal(true);
  };

  const handleUpdateEvent = async () => {
    if (!editingEvent) return;
    if (!newEvent.title || !newEvent.startDate || !newEvent.startTime || !newEvent.location?.name) {
      setError('Please fill in all required fields');
      return;
    }
    try {
      setLoading(true);
      let useFormData = imageFiles.length > 0;
      let payload;
      if (useFormData) {
        const formData = new FormData();
        formData.append('title', newEvent.title);
        formData.append('description', newEvent.description);
        formData.append('shortDescription', newEvent.shortDescription || '');
        formData.append('eventType', newEvent.eventType);
        formData.append('startDate', newEvent.startDate);
        formData.append('endDate', newEvent.endDate || newEvent.startDate);
        formData.append('startTime', newEvent.startTime);
        formData.append('endTime', newEvent.endTime || newEvent.startTime);
        // location
        formData.append('location[name]', newEvent.location.name || '');
        formData.append('location[address]', newEvent.location.address || '');
        formData.append('location[city]', newEvent.location.city || '');
        // organizer
        formData.append('organizer[name]', newEvent.organizer.name || '');
        formData.append('organizer[email]', newEvent.organizer.email || '');
        formData.append('organizer[phone]', newEvent.organizer.phone || '');
        // fee
        formData.append('capacity', newEvent.capacity || '');
        formData.append('registrationFee[amount]', newEvent.registrationFee.amount || 0);
        formData.append('registrationFee[currency]', newEvent.registrationFee.currency || 'RWF');
        formData.append('targetAudience', newEvent.targetAudience || 'All Youth');
        formData.append('isOnline', newEvent.isOnline);
        formData.append('onlineLink', newEvent.onlineLink || '');
        formData.append('isFeatured', newEvent.isFeatured);
        formData.append('status', newEvent.status || 'Draft');
        imageFiles.forEach((file) => formData.append('images', file));
        payload = formData;
      } else {
        payload = {
          title: newEvent.title,
          description: newEvent.description,
          shortDescription: newEvent.shortDescription,
          eventType: newEvent.eventType,
          startDate: newEvent.startDate,
          endDate: newEvent.endDate,
          startTime: newEvent.startTime,
          endTime: newEvent.endTime,
          location: newEvent.location,
          organizer: newEvent.organizer,
          capacity: newEvent.capacity,
          registrationFee: newEvent.registrationFee,
          targetAudience: newEvent.targetAudience,
          isOnline: newEvent.isOnline,
          onlineLink: newEvent.onlineLink,
          isFeatured: newEvent.isFeatured,
          status: newEvent.status
        };
      }
      const id = editingEvent._id || editingEvent.id;
      const res = useFormData
        ? await adminApiService.updateEvent(id, payload)
        : await adminApiService.updateEvent(id, payload);
      if (res.success) {
        await fetchEvents();
        setShowAddModal(false);
        setEditingEvent(null);
        setError(null);
      } else {
        setError(res.message || 'Failed to update event');
      }
    } catch (err) {
      console.error('Error updating event:', err);
      setError('Failed to update event');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.id !== eventId));
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: 'bg-blue-100 text-blue-800',
      ongoing: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryBadge = (category) => {
    const badges = {
      Leadership: 'bg-purple-100 text-purple-800',
      Spiritual: 'bg-blue-100 text-blue-800',
      Service: 'bg-green-100 text-green-800',
      Social: 'bg-orange-100 text-orange-800'
    };
    return badges[category] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 mb-4">
          <CalendarIcon className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Events</h3>
        <p className="text-gray-500 mb-4">{error}</p>
        <button
          onClick={fetchEvents}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Events Management</h1>
          <p className="text-gray-600">Create and manage all youth events and activities</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Create Event</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Event Image */}
            <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center overflow-hidden">
              {event.images && event.images.length > 0 ? (
                <img 
                  src={event.images[0].url || event.images[0]} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              ) : event.image ? (
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <CalendarIcon className="h-16 w-16 text-white opacity-80" />
              )}
            </div>
            
            {/* Event Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(event.status)}`}>
                  {event.status}
                </span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryBadge(event.category)}`}>
                  {event.category}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
              
              {/* Event Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-500">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  {formatDate(event.startDate || event.date)} at {event.time}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <MapPinIcon className="h-4 w-4 mr-2" />
                  {typeof event.location === 'string' ? event.location : event.location?.address || 'Location TBD'}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <UsersIcon className="h-4 w-4 mr-2" />
                  {event.registeredCount || 0}/{event.capacity || 0} participants
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Registration Progress</span>
                  <span>{event.capacity ? Math.round(((event.registeredCount || 0) / event.capacity) * 100) : 0}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${event.capacity ? ((event.registeredCount || 0) / event.capacity) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditEvent(event)}
                  className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1"
                >
                  <PencilIcon className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeleteEvent(event.id)}
                  className="px-3 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingEvent ? 'Edit Event' : 'Create New Event'}
            </h2>
            
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              {/* Basic Information */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter event title"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter event description"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type *</label>
                <select
                  value={newEvent.eventType}
                  onChange={(e) => setNewEvent({...newEvent, eventType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="Camp">Camp</option>
                  <option value="Conference">Conference</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Retreat">Retreat</option>
                  <option value="Seminar">Seminar</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Registration Requirements */}
              <div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={newEvent.requiresRegistration}
                    onChange={(e) => setNewEvent({...newEvent, requiresRegistration: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Requires Registration</span>
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  {newEvent.requiresRegistration 
                    ? 'Users will see a "Register Now" button and can register for this event'
                    : 'Users will not see a "Register Now" button - this is an open event'
                  }
                </p>
              </div>
              
              {/* Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                  <input
                    type="date"
                    value={newEvent.startDate}
                    onChange={(e) => setNewEvent({...newEvent, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={newEvent.endDate}
                    onChange={(e) => setNewEvent({...newEvent, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time *</label>
                  <input
                    type="time"
                    value={newEvent.startTime}
                    onChange={(e) => setNewEvent({...newEvent, startTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    value={newEvent.endTime}
                    onChange={(e) => setNewEvent({...newEvent, endTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* Location Information */}
              <div className="border-t pt-4">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Location Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location Name *</label>
                    <input
                      type="text"
                      value={newEvent.location.name}
                      onChange={(e) => setNewEvent({...newEvent, location: {...newEvent.location, name: e.target.value}})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Kigali Convention Centre"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                    <input
                      type="text"
                      value={newEvent.location.address}
                      onChange={(e) => setNewEvent({...newEvent, location: {...newEvent.location, address: e.target.value}})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter full address"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input
                      type="text"
                      value={newEvent.location.city}
                      onChange={(e) => setNewEvent({...newEvent, location: {...newEvent.location, city: e.target.value}})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Kigali"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Organizer Information */}
              <div className="border-t pt-4">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Organizer Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Organizer Name *</label>
                    <input
                      type="text"
                      value={newEvent.organizer.name}
                      onChange={(e) => setNewEvent({...newEvent, organizer: {...newEvent.organizer, name: e.target.value}})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter organizer name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Organizer Email *</label>
                    <input
                      type="email"
                      value={newEvent.organizer.email}
                      onChange={(e) => setNewEvent({...newEvent, organizer: {...newEvent.organizer, email: e.target.value}})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter organizer email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Organizer Phone</label>
                    <input
                      type="tel"
                      value={newEvent.organizer.phone}
                      onChange={(e) => setNewEvent({...newEvent, organizer: {...newEvent.organizer, phone: e.target.value}})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter organizer phone"
                    />
                  </div>
                </div>
              </div>
              
              {/* Event Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                  <input
                    type="number"
                    value={newEvent.capacity}
                    onChange={(e) => setNewEvent({...newEvent, capacity: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter max participants"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                  <select
                    value={newEvent.targetAudience}
                    onChange={(e) => setNewEvent({...newEvent, targetAudience: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="All Youth">All Youth</option>
                    <option value="Adventurers">Adventurers</option>
                    <option value="Pathfinders">Pathfinders</option>
                    <option value="Ambassadors">Ambassadors</option>
                    <option value="Master Guide">Master Guide</option>
                    <option value="PCM">PCM</option>
                    <option value="Leaders">Leaders</option>
                    <option value="Parents">Parents</option>
                  </select>
                </div>
              </div>

              {/* Registration Fee */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Registration Fee (Amount)</label>
                  <input
                    type="number"
                    value={newEvent.registrationFee.amount}
                    onChange={(e) => setNewEvent({...newEvent, registrationFee: {...newEvent.registrationFee, amount: e.target.value}})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter fee amount"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                  <select
                    value={newEvent.registrationFee.currency}
                    onChange={(e) => setNewEvent({...newEvent, registrationFee: {...newEvent.registrationFee, currency: e.target.value}})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="RWF">RWF</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
              </div>

              {/* Online Event Options */}
              <div className="border-t pt-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isOnline"
                    checked={newEvent.isOnline}
                    onChange={(e) => setNewEvent({...newEvent, isOnline: e.target.checked})}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="isOnline" className="text-sm font-medium text-gray-700">
                    This is an online event
                  </label>
                </div>
                {newEvent.isOnline && (
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Online Link</label>
                    <input
                      type="url"
                      value={newEvent.onlineLink}
                      onChange={(e) => setNewEvent({...newEvent, onlineLink: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter meeting link (Zoom, Teams, etc.)"
                    />
                  </div>
                )}
              </div>

              {/* Additional Options */}
              <div className="border-t pt-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={newEvent.isFeatured}
                      onChange={(e) => setNewEvent({...newEvent, isFeatured: e.target.checked})}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700">
                      Featured Event
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={newEvent.status}
                      onChange={(e) => setNewEvent({...newEvent, status: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Image Upload Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Event Images</label>
                <div className="space-y-4">
                  <div>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <p className="text-xs text-gray-500 mt-1">Select multiple images for the event</p>
                  </div>
                  
                  {/* Image Previews */}
                  {imagePreviews.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {imagePreviews.map((preview, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={preview}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border border-gray-200"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={newEvent.status || ''}
                  onChange={(e) => setNewEvent({...newEvent, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingEvent(null);
                  setNewEvent({
                    title: '',
                    description: '',
                    shortDescription: '',
                    eventType: 'Camp',
                    startDate: '',
                    endDate: '',
                    startTime: '',
                    endTime: '',
                    location: {
                      name: '',
                      address: '',
                      city: ''
                    },
                    organizer: {
                      name: '',
                      email: '',
                      phone: ''
                    },
                    requiresRegistration: true,
                    capacity: '',
                    registrationFee: {
                      amount: 0,
                      currency: 'RWF'
                    },
                    requirements: [],
                    tags: [],
                    targetAudience: 'All Youth',
                    isOnline: false,
                    onlineLink: '',
                    isFeatured: false,
                    status: 'Draft',
                    images: []
                  });
                  setImageFiles([]);
                  setImagePreviews([]);
                  setError(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={editingEvent ? handleUpdateEvent : handleAddEvent}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {editingEvent ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsManagement;

