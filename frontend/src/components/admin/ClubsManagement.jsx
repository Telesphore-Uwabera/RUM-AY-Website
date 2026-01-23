import React, { useState } from 'react';
import { 
  PlusIcon, 
  MagnifyingGlassIcon,
  UserGroupIcon,
  UsersIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

const ClubsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingClub, setEditingClub] = useState(null);

  // Mock clubs data - replace with API calls
  const [clubs, setClubs] = useState([
    {
      id: '1',
      name: 'Pathfinders',
      description: 'Designed for youth aged 10–15 to grow in faith, service, and adventure. They develop leadership, Bible knowledge, and survival skills.',
      ageRange: '10-15',
      meetingTime: 'Saturdays 2:00 PM',
      location: 'Church Hall',
      leader: 'Pastor Rukundo Isaie',
      members: ['1', '2', '3'],
      activities: ['Bible Study', 'Community Service', 'Camping'],
      image: '/src/assets/20221227_175624.webp',
      maxMembers: 30,
      currentMembers: 25,
      status: 'active',
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      name: 'Adventurers',
      description: 'For children aged 4-9, focusing on character development, friendship, and fun activities.',
      ageRange: '4-9',
      meetingTime: 'Saturdays 10:00 AM',
      location: 'Youth Center',
      leader: 'Sarah Johnson',
      members: ['4', '5', '6'],
      activities: ['Arts & Crafts', 'Nature Walks', 'Story Time'],
      image: '/src/assets/adventurers.webp',
      maxMembers: 20,
      currentMembers: 18,
      status: 'active',
      createdAt: '2024-01-05'
    },
    {
      id: '3',
      name: 'Youth Ministry',
      description: 'For young adults aged 18-30, focusing on spiritual growth, leadership, and community service.',
      ageRange: '18-30',
      meetingTime: 'Fridays 7:00 PM',
      location: 'Main Sanctuary',
      leader: 'Michael Brown',
      members: ['7', '8', '9'],
      activities: ['Bible Study', 'Leadership Training', 'Outreach Programs'],
      image: '/src/assets/youth-ministry.webp',
      maxMembers: 50,
      currentMembers: 35,
      status: 'active',
      createdAt: '2024-01-10'
    }
  ]);

  const [newClub, setNewClub] = useState({
    name: '',
    description: '',
    ageRange: '',
    meetingTime: '',
    location: '',
    leader: '',
    maxMembers: '',
    activities: []
  });

  const filteredClubs = clubs.filter(club => {
    return club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           club.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
           club.leader.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddClub = () => {
    if (newClub.name && newClub.description && newClub.leader) {
      const club = {
        ...newClub,
        id: Date.now().toString(),
        members: [],
        currentMembers: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setClubs([...clubs, club]);
      setNewClub({
        name: '',
        description: '',
        ageRange: '',
        meetingTime: '',
        location: '',
        leader: '',
        maxMembers: '',
        activities: []
      });
      setShowAddModal(false);
    }
  };

  const handleEditClub = (club) => {
    setEditingClub(club);
    setNewClub({
      name: club.name,
      description: club.description,
      ageRange: club.ageRange,
      meetingTime: club.meetingTime,
      location: club.location,
      leader: club.leader,
      maxMembers: club.maxMembers,
      activities: club.activities
    });
    setShowAddModal(true);
  };

  const handleUpdateClub = () => {
    if (editingClub && newClub.name && newClub.description && newClub.leader) {
      const updatedClubs = clubs.map(club => 
        club.id === editingClub.id 
          ? { ...club, ...newClub }
          : club
      );
      setClubs(updatedClubs);
      setEditingClub(null);
      setNewClub({
        name: '',
        description: '',
        ageRange: '',
        meetingTime: '',
        location: '',
        leader: '',
        maxMembers: '',
        activities: []
      });
      setShowAddModal(false);
    }
  };

  const handleDeleteClub = (clubId) => {
    if (window.confirm('Are you sure you want to delete this club?')) {
      setClubs(clubs.filter(club => club.id !== clubId));
    }
  };

  const handleActivityChange = (index, value) => {
    const updatedActivities = [...newClub.activities];
    updatedActivities[index] = value;
    setNewClub({ ...newClub, activities: updatedActivities });
  };

  const addActivity = () => {
    setNewClub({ ...newClub, activities: [...newClub.activities, ''] });
  };

  const removeActivity = (index) => {
    const updatedActivities = newClub.activities.filter((_, i) => i !== index);
    setNewClub({ ...newClub, activities: updatedActivities });
  };

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clubs Management</h1>
          <p className="text-gray-600">Manage youth clubs and their activities</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Create Club</span>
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
                placeholder="Search clubs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClubs.map((club) => (
          <div key={club.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Club Image */}
            <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
              <UserGroupIcon className="h-16 w-16 text-white opacity-80" />
            </div>
            
            {/* Club Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(club.status)}`}>
                  {club.status}
                </span>
                <span className="text-xs text-gray-500">{club.ageRange}</span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{club.name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{club.description}</p>
              
              {/* Club Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-500">
                  <UsersIcon className="h-4 w-4 mr-2" />
                  {club.currentMembers}/{club.maxMembers} members
                </div>
                <div className="text-sm text-gray-500">
                  <strong>Leader:</strong> {club.leader}
                </div>
                <div className="text-sm text-gray-500">
                  <strong>Meeting:</strong> {club.meetingTime}
                </div>
                <div className="text-sm text-gray-500">
                  <strong>Location:</strong> {club.location}
                </div>
              </div>
              
              {/* Activities */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Activities:</h4>
                <div className="flex flex-wrap gap-1">
                  {club.activities.slice(0, 3).map((activity, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {activity}
                    </span>
                  ))}
                  {club.activities.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{club.activities.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Membership</span>
                  <span>{Math.round((club.currentMembers / club.maxMembers) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(club.currentMembers / club.maxMembers) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditClub(club)}
                  className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1"
                >
                  <PencilIcon className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeleteClub(club.id)}
                  className="px-3 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Club Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingClub ? 'Edit Club' : 'Create New Club'}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Club Name</label>
                <input
                  type="text"
                  value={newClub.name}
                  onChange={(e) => setNewClub({...newClub, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter club name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newClub.description}
                  onChange={(e) => setNewClub({...newClub, description: e.target.value})}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter club description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age Range</label>
                  <input
                    type="text"
                    value={newClub.ageRange}
                    onChange={(e) => setNewClub({...newClub, ageRange: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 10-15"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Members</label>
                  <input
                    type="number"
                    value={newClub.maxMembers}
                    onChange={(e) => setNewClub({...newClub, maxMembers: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter max members"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Time</label>
                  <input
                    type="text"
                    value={newClub.meetingTime}
                    onChange={(e) => setNewClub({...newClub, meetingTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Saturdays 2:00 PM"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={newClub.location}
                    onChange={(e) => setNewClub({...newClub, location: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter meeting location"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Club Leader</label>
                <input
                  type="text"
                  value={newClub.leader}
                  onChange={(e) => setNewClub({...newClub, leader: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter leader name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Activities</label>
                <div className="space-y-2">
                  {newClub.activities.map((activity, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        value={activity}
                        onChange={(e) => handleActivityChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter activity"
                      />
                      <button
                        onClick={() => removeActivity(index)}
                        className="px-3 py-2 text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addActivity}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    + Add Activity
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingClub(null);
                  setNewClub({
                    name: '',
                    description: '',
                    ageRange: '',
                    meetingTime: '',
                    location: '',
                    leader: '',
                    maxMembers: '',
                    activities: []
                  });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={editingClub ? handleUpdateClub : handleAddClub}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {editingClub ? 'Update Club' : 'Create Club'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubsManagement;
