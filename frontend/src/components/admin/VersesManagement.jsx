import React, { useState, useEffect } from 'react';
import { 
  DocumentTextIcon, 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  EyeIcon,
  BookOpenIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../../services/adminApi';

const VersesManagement = () => {
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingVerse, setEditingVerse] = useState(null);
  const [formData, setFormData] = useState({
    text: '',
    reference: '',
    version: 'NIV',
    book: '',
    chapter: '',
    verse: '',
    category: 'Love',
    theme: '',
    tags: '',
    context: '',
    commentary: '',
    application: '',
    featured: false,
    isActive: true
  });

  useEffect(() => {
    fetchVerses();
  }, []);

  const fetchVerses = async () => {
    try {
      setLoading(true);
      const response = await adminApiService.getAllVerses();
      if (response.success) {
        setVerses(response.data);
      }
    } catch (err) {
      console.error('Error fetching verses:', err);
      setError('Failed to load verses');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const verseData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      };

      if (editingVerse) {
        await adminApiService.updateVerse(editingVerse._id, verseData);
      } else {
        await adminApiService.createVerse(verseData);
      }

      setShowForm(false);
      setEditingVerse(null);
      setFormData({
        text: '',
        reference: '',
        version: 'NIV',
        book: '',
        chapter: '',
        verse: '',
        category: 'Love',
        theme: '',
        tags: '',
        context: '',
        commentary: '',
        application: '',
        featured: false,
        isActive: true
      });
      fetchVerses();
    } catch (err) {
      console.error('Error saving verse:', err);
      alert('Failed to save verse');
    }
  };

  const handleEdit = (verse) => {
    setEditingVerse(verse);
    setFormData({
      text: verse.text,
      reference: verse.reference,
      version: verse.version || 'NIV',
      book: verse.book || '',
      chapter: verse.chapter || '',
      verse: verse.verse || '',
      category: verse.category || 'Love',
      theme: verse.theme || '',
      tags: verse.tags ? verse.tags.join(', ') : '',
      context: verse.context || '',
      commentary: verse.commentary || '',
      application: verse.application || '',
      featured: verse.featured || false,
      isActive: verse.isActive !== false
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this verse?')) {
      try {
        await adminApiService.deleteVerse(id);
        fetchVerses();
      } catch (err) {
        console.error('Error deleting verse:', err);
        alert('Failed to delete verse');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Bible Verses Management</h2>
            <p className="text-gray-600 mt-1">Manage daily Bible verses and inspirational quotes</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add Verse</span>
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              {editingVerse ? 'Edit Bible Verse' : 'Add New Bible Verse'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bible Reference *
                </label>
                <input
                  type="text"
                  value={formData.reference}
                  onChange={(e) => setFormData({...formData, reference: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="e.g., John 3:16, Psalm 23:1-6"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verse Text *
                </label>
                <textarea
                  value={formData.text}
                  onChange={(e) => setFormData({...formData, text: e.target.value})}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Enter the full verse text..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bible Version *
                  </label>
                  <select
                    value={formData.version}
                    onChange={(e) => setFormData({...formData, version: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    required
                  >
                    <option value="NIV">NIV</option>
                    <option value="KJV">KJV</option>
                    <option value="ESV">ESV</option>
                    <option value="NKJV">NKJV</option>
                    <option value="Kinyarwanda">Kinyarwanda</option>
                    <option value="French">French</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Book Name *
                  </label>
                  <input
                    type="text"
                    value={formData.book}
                    onChange={(e) => setFormData({...formData, book: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="e.g., John, Psalms, Genesis"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chapter *
                  </label>
                  <input
                    type="number"
                    value={formData.chapter}
                    onChange={(e) => setFormData({...formData, chapter: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="e.g., 3"
                    min="1"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Verse Number *
                  </label>
                  <input
                    type="text"
                    value={formData.verse}
                    onChange={(e) => setFormData({...formData, verse: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="e.g., 16, 1-6, 1-3,5"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    required
                  >
                    <option value="Love">Love</option>
                    <option value="Faith">Faith</option>
                    <option value="Hope">Hope</option>
                    <option value="Peace">Peace</option>
                    <option value="Joy">Joy</option>
                    <option value="Strength">Strength</option>
                    <option value="Guidance">Guidance</option>
                    <option value="Forgiveness">Forgiveness</option>
                    <option value="Salvation">Salvation</option>
                    <option value="Prayer">Prayer</option>
                    <option value="Worship">Worship</option>
                    <option value="Service">Service</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Youth">Youth</option>
                    <option value="Family">Family</option>
                    <option value="Encouragement">Encouragement</option>
                    <option value="Wisdom">Wisdom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Theme *
                  </label>
                  <input
                    type="text"
                    value={formData.theme}
                    onChange={(e) => setFormData({...formData, theme: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="e.g., God's Love, Salvation, Faith"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="love, faith, hope, peace, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Context (Optional)
                </label>
                <textarea
                  value={formData.context}
                  onChange={(e) => setFormData({...formData, context: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Historical or biblical context..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Commentary (Optional)
                </label>
                <textarea
                  value={formData.commentary}
                  onChange={(e) => setFormData({...formData, commentary: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Brief commentary or explanation..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application (Optional)
                </label>
                <textarea
                  value={formData.application}
                  onChange={(e) => setFormData({...formData, application: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="How to apply this verse in daily life..."
                />
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                    className="h-4 w-4 text-blue-900 focus:ring-blue-900 border-gray-300 rounded"
                  />
                  <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">
                    Featured Verse
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                    className="h-4 w-4 text-blue-900 focus:ring-blue-900 border-gray-300 rounded"
                  />
                  <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                    Active
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingVerse(null);
                    setFormData({
                      text: '',
                      reference: '',
                      version: 'NIV',
                      book: '',
                      chapter: '',
                      verse: '',
                      category: 'Love',
                      theme: '',
                      tags: '',
                      context: '',
                      commentary: '',
                      application: '',
                      featured: false,
                      isActive: true
                    });
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-900 transition-colors"
                >
                  {editingVerse ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Verses List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {verses.length === 0 ? (
          <div className="text-center py-12">
            <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No verses found</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by adding a new Bible verse.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reference
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verse Text
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {verses.map((verse) => (
                  <tr key={verse._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {verse.reference}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-md">
                        {verse.text.length > 100 ? `${verse.text.substring(0, 100)}...` : verse.text}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          verse.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {verse.isActive ? 'Active' : 'Inactive'}
                        </span>
                        {verse.featured && (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            <StarIcon className="h-3 w-3 mr-1" />
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(verse)}
                        className="text-blue-900 hover:text-blue-900 mr-3"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(verse._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default VersesManagement;
