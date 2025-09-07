import React, { useState } from 'react';
import { 
  MagnifyingGlassIcon,
  EnvelopeIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';

const ContactManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedView, setSelectedView] = useState('all');

  // Mock contact data - replace with API calls
  const [contacts, setContacts] = useState([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@example.com',
      phone: '+250788123456',
      subject: 'Youth Ministry Inquiry',
      message: 'I would like to know more about joining the youth ministry program. What are the requirements and how can I get involved?',
      status: 'read',
      submittedAt: '2024-12-20T10:00:00.000Z',
      readAt: '2024-12-20T14:30:00.000Z',
      repliedAt: null,
      adminNotes: 'Interested in youth ministry. Follow up with program details.',
      createdAt: '2024-12-20T10:00:00.000Z',
      updatedAt: '2024-12-20T14:30:00.000Z'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      phone: '+250788654321',
      subject: 'Event Registration Question',
      message: 'I tried to register for the Youth Leadership Camp but the form is not working. Can you help me with this?',
      status: 'pending',
      submittedAt: '2024-12-21T09:15:00.000Z',
      readAt: null,
      repliedAt: null,
      adminNotes: 'Technical issue with registration form. Need to investigate.',
      createdAt: '2024-12-21T09:15:00.000Z',
      updatedAt: '2024-12-21T09:15:00.000Z'
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'michael.brown@example.com',
      phone: '+250788111111',
      subject: 'Volunteer Opportunity',
      message: 'I am interested in volunteering for youth events and activities. How can I get started and what positions are available?',
      status: 'replied',
      submittedAt: '2024-12-19T16:45:00.000Z',
      readAt: '2024-12-19T17:00:00.000Z',
      repliedAt: '2024-12-20T10:30:00.000Z',
      adminNotes: 'Sent volunteer application form and schedule of upcoming events.',
      createdAt: '2024-12-19T16:45:00.000Z',
      updatedAt: '2024-12-20T10:30:00.000Z'
    }
  ]);

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || contact.status === selectedStatus;
    const matchesView = selectedView === 'all' || 
                       (selectedView === 'unread' && contact.status === 'pending') ||
                       (selectedView === 'replied' && contact.status === 'replied');
    return matchesSearch && matchesStatus && matchesView;
  });

  const handleStatusChange = (contactId, newStatus) => {
    const now = new Date().toISOString();
    setContacts(contacts.map(contact => {
      if (contact.id === contactId) {
        const updates = { status: newStatus, updatedAt: now };
        if (newStatus === 'read' && !contact.readAt) {
          updates.readAt = now;
        } else if (newStatus === 'replied' && !contact.repliedAt) {
          updates.repliedAt = now;
        }
        return { ...contact, ...updates };
      }
      return contact;
    }));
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
              <EnvelopeIcon className="h-6 w-6 text-blue-600" />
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
              <CheckIcon className="h-6 w-6 text-blue-600" />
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
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedView}
              onChange={(e) => setSelectedView(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Messages</option>
              <option value="unread">Unread</option>
              <option value="replied">Replied</option>
            </select>
            
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contacts List */}
      <div className="space-y-4">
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
                    <strong className="text-blue-700">Admin Notes:</strong>
                    <p className="text-blue-600 mt-1">{contact.adminNotes}</p>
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
                    className="px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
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
                    className="px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
                  >
                    <XMarkIcon className="h-4 w-4" />
                    <span>Mark as Unreplied</span>
                  </button>
                )}
              </div>
              
              <div className="flex space-x-2">
                <button className="px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-1">
                  <EyeIcon className="h-4 w-4" />
                  <span>View Details</span>
                </button>
                <button className="px-3 py-2 border border-blue-300 text-blue-700 text-sm rounded-lg hover:bg-blue-50 transition-colors">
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
    </div>
  );
};

export default ContactManagement;
