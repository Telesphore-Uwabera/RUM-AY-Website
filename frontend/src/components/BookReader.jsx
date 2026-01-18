import React, { useState, useEffect } from 'react';
import { BookOpenIcon, EyeIcon, XCircleIcon } from '@heroicons/react/24/solid';
import { DocumentIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import apiService from '../services/api';

const BookReader = ({ bookId, onClose }) => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(true);

  useEffect(() => {
    fetchBook();
  }, [bookId]);

  // Handle iframe load errors
  useEffect(() => {
    const handleIframeError = () => {
      const fallback = document.getElementById('pdf-fallback');
      if (fallback) {
        fallback.classList.remove('hidden');
      }
    };

    // Add error handling for iframe
    const iframe = document.querySelector('iframe[title*="PDF Viewer"]');
    if (iframe) {
      iframe.addEventListener('error', handleIframeError);
      
      // Also check if iframe loads but shows an error page
      iframe.addEventListener('load', () => {
        setTimeout(() => {
          try {
            // Try to access iframe content to check if it loaded properly
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
            if (iframeDoc && iframeDoc.body) {
              const bodyText = iframeDoc.body.textContent || iframeDoc.body.innerText;
              if (bodyText.includes('error') || bodyText.includes('401') || bodyText.includes('403')) {
                handleIframeError();
              }
            }
          } catch (e) {
            // Cross-origin restrictions, but that's okay
            console.log('Cannot access iframe content due to CORS');
          }
        }, 2000);
      });
    }

    return () => {
      if (iframe) {
        iframe.removeEventListener('error', handleIframeError);
      }
    };
  }, [book]);

  const fetchBook = async () => {
    try {
      setLoading(true);
      const response = await apiService.getBookForReading(bookId);
      console.log('API Response:', response);
      console.log('Book title from API:', response.data?.title);
      if (response.success) {
        const bookData = {
          ...response.data,
          readUrl: response.readUrl.startsWith('/src/assets/') ? response.readUrl : response.readUrl,
          downloadUrl: response.downloadUrl
        };
        console.log('Setting book data:', bookData);
        console.log('Book title in bookData:', bookData.title);
        setBook(bookData);
        // For PDF files, we'll estimate pages based on file size
        // In a real implementation, you'd use a PDF.js library
        if (response.data.fileFormat === 'pdf') {
          const estimatedPages = Math.max(1, Math.floor(response.data.fileSize / 50000)); // Rough estimate
          setTotalPages(estimatedPages);
        } else {
          setTotalPages(1); // For other formats, show as single page
        }
      } else {
        setError('Failed to load book');
      }
    } catch (err) {
      console.error('Error fetching book:', err);
      setError('Failed to load book');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    console.log('Download triggered');
    console.log('Book object:', book);
    console.log('Book title:', book?.title);
    console.log('Book fileFormat:', book?.fileFormat);
    console.log('Download URL:', book?.downloadUrl);
    
    if (book?.downloadUrl) {
      // Clean the title for filename (remove invalid characters)
      const cleanTitle = book.title.replace(/[<>:"/\\|?*]/g, '_');
      
      // Ensure PDF files always have .pdf extension
      const fileExtension = book.fileFormat === 'pdf' ? 'pdf' : book.fileFormat;
      const filename = `${cleanTitle}.${fileExtension}`;
      
      console.log('Setting download filename:', filename);
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = book.downloadUrl;
      link.download = filename;
      
      // Set additional attributes to force download
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      
      // Add to DOM, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReadOnline = () => {
    if (book?.readUrl) {
      // Open PDF in browser for viewing (not downloading)
      window.open(book.readUrl, '_blank');
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading book...</p>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 text-center max-w-md">
          <div className="flex justify-center mb-4">
            <XCircleIcon className="w-16 h-16 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-red-600 mb-4">Error</h3>
          <p className="text-gray-600 mb-6">{error || 'Book not found'}</p>
          <button
            onClick={onClose}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-lg shadow-2xl ${isFullscreen ? 'w-full h-full' : 'w-full max-w-4xl h-5/6'} flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 truncate">{book.title}</h2>
            <p className="text-sm text-gray-600">by {book.author}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? '⤓' : '⤢'}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Book Content */}
        <div className="flex-1 flex flex-col">
          {book.fileFormat === 'pdf' ? (
            <div className="flex-1 bg-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <DocumentIcon className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">PDF Document</h3>
                <p className="text-gray-600 mb-6">Choose how you'd like to access this PDF:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleDownload}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center"
                  >
                    <ArrowDownTrayIcon className="w-4 h-4 mr-2" /> Download PDF
                  </button>
                  <button
                    onClick={handleReadOnline}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center"
                  >
                    <span className="flex items-center"><BookOpenIcon className="w-4 h-4 mr-1" /> Read Online</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Other file formats */
            <div className="flex-1 bg-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <DocumentIcon className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {book.fileFormat?.toUpperCase()} Document
                </h3>
                <p className="text-gray-600 mb-6">Choose how you'd like to access this document:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleDownload}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center"
                  >
                    <ArrowDownTrayIcon className="w-4 h-4 mr-2" /> Download {book.fileFormat?.toUpperCase()}
                  </button>
                  <button
                    onClick={handleReadOnline}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center"
                  >
                    <span className="flex items-center"><BookOpenIcon className="w-4 h-4 mr-1" /> Read Online</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><EyeIcon className="w-4 h-4 mr-1" /> {book.views || 0} views</span>
            <span className="flex items-center"><DocumentIcon className="w-4 h-4 mr-1" /> {book.fileFormat?.toUpperCase()}</span>
            {book.fileSizeMB && <span className="flex items-center"><ArrowDownTrayIcon className="w-4 h-4 mr-1" /> {book.fileSizeMB} MB</span>}
          </div>
          <div className="flex items-center space-x-2">
            <span>Category: {book.category}</span>
            <span>•</span>
            <span>Language: {book.language}</span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default BookReader;
