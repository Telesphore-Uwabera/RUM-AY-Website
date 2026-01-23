import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon,
  EnvelopeIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../../services/adminApi';

const ContactManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [contacts, setContacts] = useState([]);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [replying, setReplying] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedContactDetails, setSelectedContactDetails] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const res = await adminApiService.getAllContacts();
        if (res.success) {
          setContacts(res.data);
        } else {
          setContacts([]);
        }
      } catch (e) {
        console.error('Failed to load contacts', e);
        setContacts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  // handle status changes locally until a backend endpoint exists

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || contact.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (contactId, newStatus) => {
    try {
      const res = await adminApiService.updateContactStatus(contactId, newStatus);
      if (res.success) {
        // Refresh list or update in place
        setContacts(contacts.map(c => (c._id === contactId || c.id === contactId) ? res.data : c));
      }
    } catch (e) {
      console.error('Failed to update contact status', e);
    }
  };

  const handleViewDetails = (contact) => {
    setSelectedContactDetails(contact);
    setShowDetailsModal(true);
    
    // Mark as read if not already read
    if (contact.status === 'new' || contact.status === 'pending') {
      handleStatusChange(contact.id || contact._id, 'read');
    }
  };

  const handleReply = (contact) => {
    setSelectedContact(contact);
    setReplyMessage('');
    setShowReplyModal(true);
  };

  const handleSendReply = async () => {
    if (!replyMessage.trim() || !selectedContact) return;

    try {
      setReplying(true);
      const res = await adminApiService.respondToContact(selectedContact.id || selectedContact._id, {
        replyMessage: replyMessage.trim(),
        adminName: 'Admin' // You can get this from user context
      });

      if (res.success) {
        // Update the contact status to replied
        setContacts(contacts.map(c => 
          (c._id === selectedContact._id || c.id === selectedContact.id) 
            ? { ...c, status: 'replied', repliedAt: new Date() }
            : c
        ));
        
        setShowReplyModal(false);
        setSelectedContact(null);
        setReplyMessage('');
        
        // Show success message
        alert('Reply sent successfully!');
      } else {
        alert('Failed to send reply. Please try again.');
      }
    } catch (e) {
      console.error('Failed to send reply', e);
      alert('Failed to send reply. Please try again.');
    } finally {
      setReplying(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      read: 'bg-blue-100 text-blue-800',
      replied: 'bg-green-100 text-green-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <EnvelopeIcon className="h-4 w-4" />;
      case 'read':
        return <CheckIcon className="h-4 w-4" />;
      case 'replied':
        return <CheckIcon className="h-4 w-4" />;
      default:
        return <EnvelopeIcon className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStats = () => {
    const total = contacts.length;
    const pending = contacts.filter(c => c.status === 'pending').length;
    const read = contacts.filter(c => c.status === 'read').length;
    const replied = contacts.filter(c => c.status === 'replied').length;
    
    return { total, pending, read, replied };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Contact Management</h1>
        <p className="text-gray-600">Manage contact form submissions and inquiries</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-50">
              <EnvelopeIcon className="h-6 w-6 text-blue-900" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-50">
              <EnvelopeIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-50">
              <CheckIcon className="h-6 w-6 text-blue-900" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Read</p>
              <p className="text-2xl font-bold text-gray-900">{stats.read}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-50">
              <CheckIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Replied</p>
              <p className="text-2xl font-bold text-gray-900">{stats.replied}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contacts List */}
      <div className="space-y-4">
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900 mx-auto"></div>
          </div>
        )}
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{contact.subject}</h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(contact.status)}`}>
                    {getStatusIcon(contact.status)}
                    <span className="ml-1">{contact.status}</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                  <div>
                    <strong>From:</strong> {contact.name} ({contact.email})
                  </div>
                  <div>
                    <strong>Phone:</strong> {contact.phone}
                  </div>
                  <div>
                    <strong>Submitted:</strong> {formatDate(contact.submittedAt)}
                  </div>
                </div>
                
                <div className="mb-4">
                  <strong className="text-gray-700">Message:</strong>
                  <p className="text-gray-600 mt-1">{contact.message}</p>
                </div>
                
                {contact.adminNotes && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <strong className="text-blue-900">Admin Notes:</strong>
                    <p className="text-blue-900 mt-1">{contact.adminNotes}</p>
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-500">
                  <div>
                    <strong>Read:</strong> {formatDate(contact.readAt)}
                  </div>
                  <div>
                    <strong>Replied:</strong> {formatDate(contact.repliedAt)}
                  </div>
                  <div>
                    <strong>Last Updated:</strong> {formatDate(contact.updatedAt)}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex space-x-2">
                {contact.status === 'pending' && (
                  <button
                    onClick={() => handleStatusChange(contact.id, 'read')}
                    className="px-3 py-2 bg-blue-900 text-white text-sm rounded-lg hover:bg-blue-900 transition-colors flex items-center space-x-1"
                  >
                    <CheckIcon className="h-4 w-4" />
                    <span>Mark as Read</span>
                  </button>
                )}
                
                {contact.status === 'read' && (
                  <button
                    onClick={() => handleStatusChange(contact.id, 'replied')}
                    className="px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1"
                  >
                    <CheckIcon className="h-4 w-4" />
                    <span>Mark as Replied</span>
                  </button>
                )}
                
                {contact.status === 'replied' && (
                  <button
                    onClick={() => handleStatusChange(contact.id, 'read')}
                    className="px-3 py-2 bg-blue-900 text-white text-sm rounded-lg hover:bg-blue-900 transition-colors flex items-center space-x-1"
                  >
                    <XMarkIcon className="h-4 w-4" />
                    <span>Mark as Unreplied</span>
                  </button>
                )}
              </div>
              
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleViewDetails(contact)}
                  className="px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-1"
                >
                  <EyeIcon className="h-4 w-4" />
                  <span>View Details</span>
                </button>
                <button 
                  onClick={() => handleReply(contact)}
                  className="px-3 py-2 border border-blue-800 text-blue-900 text-sm rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredContacts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <EnvelopeIcon className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No contacts found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Reply Modal */}
      {showReplyModal && selectedContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Reply to Contact</h3>
                <button
                  onClick={() => setShowReplyModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Original Message</h4>
                <p className="text-sm text-gray-600 mb-1">
                  <strong>From:</strong> {selectedContact.name} ({selectedContact.email})
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Subject:</strong> {selectedContact.subject}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Message:</strong> {selectedContact.message}
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Reply
                </label>
                <textarea
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  placeholder="Type your reply message here..."
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowReplyModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  disabled={replying}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendReply}
                  disabled={!replyMessage.trim() || replying}
                  className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {replying ? 'Sending...' : 'Send Reply'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && selectedContactDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Contact Details</h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedContactDetails.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedContactDetails.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedContactDetails.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(selectedContactDetails.status)}`}>
                      {selectedContactDetails.status}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Subject</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedContactDetails.subject}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Message</label>
                  <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-900 whitespace-pre-wrap">{selectedContactDetails.message}</p>
                  </div>
                </div>

                {selectedContactDetails.adminNotes && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Admin Notes</label>
                    <div className="mt-1 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-900">{selectedContactDetails.adminNotes}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Submitted</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedContactDetails.submittedAt)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Read</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedContactDetails.readAt)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Replied</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedContactDetails.repliedAt)}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    handleReply(selectedContactDetails);
                  }}
                  className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-900 transition-colors"
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactManagement;
