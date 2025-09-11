import React, { useState, useEffect } from 'react';
import { 
  CalendarIcon, 
  UserIcon, 
  EnvelopeIcon, 
  PhoneIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../services/api';

const EventRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  // No fallback data - show empty state when no registrations

  useEffect(() => {
    fetchRegistrations();
    fetchEvents();
  }, []);

  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await adminApiService.getAllRegistrations();
      if (response.success) {
        setRegistrations(response.data);
      } else {
        setError(`API Error: ${response.message || 'Failed to fetch registrations'}`);
      }
    } catch (err) {
      console.error('Error fetching registrations:', err);
      if (err.message.includes('401') || err.message.includes('Access denied')) {
        setError('Authentication required. Please log in again.');
      } else {
        setError(`Connection Error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await adminApiService.getAllEvents();
      if (response.success) {
        setEvents(response.data);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircleIcon className="w-4 h-4" />;
      case 'pending':
        return <ClockIcon className="w-4 h-4" />;
      case 'cancelled':
        return <XCircleIcon className="w-4 h-4" />;
      default:
        return <ClockIcon className="w-4 h-4" />;
    }
  };

  const displayRegistrations = registrations;
  const displayEvents = events;
  
  const filteredRegistrations = displayRegistrations.filter(reg => {
    // Handle both string IDs and object references for event matching
    const regEventId = typeof reg.event === 'string' ? reg.event : reg.event?._id || reg.event?.id;
    const eventMatch = selectedEvent === 'all' || regEventId === selectedEvent;
    const statusMatch = selectedStatus === 'all' || reg.status === selectedStatus;
    return eventMatch && statusMatch;
  });

  const getEventTitle = (eventId) => {
    // Handle both string IDs and object references
    const id = typeof eventId === 'string' ? eventId : eventId?._id || eventId?.id;
    const event = displayEvents.find(e => e._id === id);
    return event ? event.title : 'Unknown Event';
  };

  // Action handlers
  const handleViewRegistration = (registration) => {
    setSelectedRegistration(registration);
    setShowModal(true);
  };

  const handleApproveRegistration = async (registrationId) => {
    try {
      setActionLoading(registrationId);
      const response = await adminApiService.updateRegistrationStatus(registrationId, 'Confirmed');
      
      if (response.success) {
        // Update local state
        setRegistrations(prev => 
          prev.map(reg => 
            reg._id === registrationId 
              ? { ...reg, status: 'Confirmed' }
              : reg
          )
        );
        alert('Registration approved successfully!');
      } else {
        alert('Failed to approve registration');
      }
    } catch (error) {
      console.error('Error approving registration:', error);
      alert('Error approving registration');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectRegistration = async (registrationId) => {
    if (window.confirm('Are you sure you want to reject this registration?')) {
      try {
        setActionLoading(registrationId);
        const response = await adminApiService.updateRegistrationStatus(registrationId, 'Rejected');
        
        if (response.success) {
          // Update local state
          setRegistrations(prev => 
            prev.map(reg => 
              reg._id === registrationId 
                ? { ...reg, status: 'Rejected' }
                : reg
            )
          );
          alert('Registration rejected successfully!');
        } else {
          alert('Failed to reject registration');
        }
      } catch (error) {
        console.error('Error rejecting registration:', error);
        alert('Error rejecting registration');
      } finally {
        setActionLoading(null);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Event Registrations</h2>
            <p className="text-gray-600 mt-1">Manage and track event registrations</p>
            {error && (
              <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm font-medium">Error: {error}</p>
                <button 
                  onClick={() => { fetchRegistrations(); fetchEvents(); }}
                  className="mt-2 px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 px-4 py-2 rounded-lg">
              <span className="text-sm text-blue-600 font-medium">
                Total: {registrations.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Event
            </label>
            <select
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Events</option>
              {displayEvents.map(event => (
                <option key={event._id} value={event._id}>
                  {event.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={fetchRegistrations}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Registrations Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {filteredRegistrations.length === 0 ? (
          <div className="text-center py-12">
            <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No registrations found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {selectedEvent !== 'all' || selectedStatus !== 'all' 
                ? 'Try adjusting your filters' 
                : 'No one has registered for events yet'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Registration Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRegistrations.map((registration) => (
                  <tr key={registration._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <UserIcon className="h-6 w-6 text-blue-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {registration.user?.name || registration.registrationData?.fullName || 'Unknown User'}
                          </div>
                          <div className="text-sm text-gray-500">
                            {registration.user?._id ? `ID: ${registration.user._id}` : 'Public Registration'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {getEventTitle(registration.event)}
                      </div>
                      <div className="text-sm text-gray-500">
                        Event ID: {typeof registration.event === 'string' ? registration.event : registration.event?._id || registration.event?.id || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <EnvelopeIcon className="h-4 w-4 text-gray-400 mr-2" />
                        {registration.user?.email || registration.registrationData?.email || 'No email'}
                      </div>
                      {(registration.user?.phone || registration.registrationData?.phone) && (
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                          {registration.user?.phone || registration.registrationData?.phone}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(registration.status)}`}>
                        {getStatusIcon(registration.status)}
                        <span className="ml-1 capitalize">{registration.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(registration.registrationDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        onClick={() => handleViewRegistration(registration)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                        title="View Details"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleApproveRegistration(registration._id)}
                        disabled={actionLoading === registration._id || registration.status === 'Confirmed'}
                        className={`mr-3 ${registration.status === 'Confirmed' 
                          ? 'text-gray-400 cursor-not-allowed' 
                          : 'text-green-600 hover:text-green-900'
                        } ${actionLoading === registration._id ? 'opacity-50' : ''}`}
                        title="Approve Registration"
                      >
                        {actionLoading === registration._id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
                        ) : (
                          <CheckCircleIcon className="h-4 w-4" />
                        )}
                      </button>
                      <button 
                        onClick={() => handleRejectRegistration(registration._id)}
                        disabled={actionLoading === registration._id || registration.status === 'Rejected'}
                        className={`${registration.status === 'Rejected' 
                          ? 'text-gray-400 cursor-not-allowed' 
                          : 'text-red-600 hover:text-red-900'
                        } ${actionLoading === registration._id ? 'opacity-50' : ''}`}
                        title="Reject Registration"
                      >
                        {actionLoading === registration._id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                        ) : (
                          <XCircleIcon className="h-4 w-4" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Registration Details Modal */}
      {showModal && selectedRegistration && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Registration Details</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                {/* Personal Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Personal Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500">Full Name:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.fullName || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Email:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.email || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Phone:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.phone || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Age:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.age || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Gender:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.gender || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Club:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.club || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Emergency Contact</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500">Name:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.emergencyContact?.name || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Phone:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.emergencyContact?.phone || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Medical Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Medical Information</h4>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm font-medium text-gray-500">Dietary Restrictions:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.medicalInfo?.dietaryRestrictions || 'None'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Medical Conditions:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.medicalInfo?.conditions || 'None'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500">Special Requests:</span>
                      <p className="text-sm text-gray-900">{selectedRegistration.registrationData?.specialRequests || 'None'}</p>
                    </div>
                  </div>
                </div>

                {/* Registration Status */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Registration Status</h4>
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedRegistration.status)}`}>
                      {getStatusIcon(selectedRegistration.status)}
                      <span className="ml-1 capitalize">{selectedRegistration.status}</span>
                    </span>
                    <span className="text-sm text-gray-500">
                      Registered: {new Date(selectedRegistration.registrationDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  Close
                </button>
                {selectedRegistration.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => {
                        handleApproveRegistration(selectedRegistration._id);
                        setShowModal(false);
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        handleRejectRegistration(selectedRegistration._id);
                        setShowModal(false);
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventRegistrations;
