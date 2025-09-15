import React, { useState, useEffect } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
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
      if (response.success) {
        setBook({
          ...response.data,
          readUrl: response.readUrl.startsWith('/src/assets/') ? response.readUrl : response.readUrl,
          downloadUrl: response.downloadUrl
        });
        if (response.data.fileFormat === 'pdf') {
          try {
            // Configure PDF.js worker for Vite
            pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;
            const loadingTask = pdfjsLib.getDocument({ url: response.readUrl });
            const pdf = await loadingTask.promise;
            setTotalPages(pdf.numPages || 1);
          } catch (e) {
            // Fallback to 1 page if PDF.js fails
            setTotalPages(1);
          }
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

  const handleReadOnline = () => {
    if (book?.readUrl) {
      try {
        // Try to open the file in a new tab for online reading
        const newWindow = window.open(book.readUrl, '_blank');
        
        // Check if the window was blocked or failed to open
        if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
          // If popup was blocked, try direct navigation
          window.location.href = book.readUrl;
        }
        
        // Set a timeout to check if the page loaded successfully
        setTimeout(() => {
          if (newWindow && !newWindow.closed) {
            try {
              // Try to access the window to see if it loaded
              newWindow.focus();
            } catch (e) {
              // If we can't access the window, it might have failed to load
              console.log('Window might have failed to load, suggesting download instead');
            }
          }
        }, 2000);
      } catch (error) {
        console.error('Error opening PDF:', error);
        alert('Unable to open PDF online. Please try downloading it instead.');
      }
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
          <div className="text-6xl mb-4">❌</div>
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
            <div className="flex-1 flex flex-col">
              {/* PDF Viewer */}
              <div className="flex-1 bg-gray-100">
                <div className="h-full flex flex-col">
                  {/* PDF Embed */}
                  <div className="flex-1 relative">
                    {/* Loading indicator */}
                    {pdfLoading && (
                      <div className="absolute inset-0 bg-white flex items-center justify-center z-10">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                          <p className="text-gray-600">Loading PDF...</p>
                        </div>
                      </div>
                    )}
                    
                    <iframe
                      src={book.readUrl}
                      className="w-full h-full border-0"
                      title={`${book.title} - PDF Viewer`}
                      onLoad={() => {
                        setPdfLoading(false);
                        console.log('PDF iframe loaded successfully');
                      }}
                      onError={() => {
                        console.log('PDF iframe failed to load');
                        setPdfLoading(false);
                        const fallback = document.getElementById('pdf-fallback');
                        if (fallback) {
                          fallback.classList.remove('hidden');
                        }
                      }}
                    />
                    
                    {/* Fallback overlay if PDF doesn't load */}
                    <div className="absolute inset-0 bg-white bg-opacity-95 flex items-center justify-center hidden z-20" id="pdf-fallback">
                      <div className="text-center p-8">
                        <div className="text-6xl mb-4">📄</div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">PDF Viewer Not Available</h3>
                        <p className="text-gray-600 mb-4">The PDF couldn't be displayed inline. Please use one of the options below:</p>
                        <div className="flex justify-center">
                          <button
                            onClick={handleReadOnline}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                          >
                            📖 Open in New Tab
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="p-4 bg-white border-t border-gray-200">
                    <div className="flex justify-center">
                      <button
                        onClick={handleReadOnline}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold transition-colors text-sm"
                      >
                        📖 Open in New Tab
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Page Navigation */}
              <div className="flex items-center justify-between p-4 bg-gray-50 border-t">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage <= 1}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
                >
                  ← Previous
                </button>
                <span className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage >= totalPages}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
                >
                  Next →
                </button>
              </div>
            </div>
          ) : (
            /* Other file formats */
            <div className="flex-1 bg-gray-100 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📄</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {book.fileFormat?.toUpperCase()} Document
                </h3>
                <p className="text-gray-600 mb-4">
                  This file format is best viewed by opening in a new tab
                </p>
                <div className="flex justify-center">
                  <button
                    onClick={handleReadOnline}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    📖 Open in New Tab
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
            <span>👁️ {book.views || 0} views</span>
            <span>📄 {book.fileFormat?.toUpperCase()}</span>
            {book.fileSizeMB && <span>💾 {book.fileSizeMB} MB</span>}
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
