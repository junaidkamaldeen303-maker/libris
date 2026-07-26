import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';

const AdminHome = () => {
  const [pendingBooks, setPendingBooks] = useState([]);
  const [approvedBooks, setApprovedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const pendingQuery = query(collection(db, 'books'), where('status', '==', 'pending'));
    const approvedQuery = query(collection(db, 'books'), where('status', '==', 'approved'));
    
    const pendingSnapshot = await getDocs(pendingQuery);
    const approvedSnapshot = await getDocs(approvedQuery);
    
    setPendingBooks(pendingSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setApprovedBooks(approvedSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setLoading(false);
  };

  const handleReview = async (bookId, action, reason = '') => {
    await updateDoc(doc(db, 'books', bookId), {
      status: action,
      rejectionReason: reason || null,
      approvedAt: action === 'approved' ? new Date().toISOString() : null
    });
    fetchData();
    setSelectedBook(null);
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Pending Reviews */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Pending Reviews ({pendingBooks.length})</h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Author</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Submitted</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingBooks.map(book => (
                <tr key={book.id} className="border-t border-gray-200 dark:border-gray-700">
                  <td className="px-6 py-4">{book.title}</td>
                  <td className="px-6 py-4">{book.authorName}</td>
                  <td className="px-6 py-4 capitalize">{book.type}</td>
                  <td className="px-6 py-4">{new Date(book.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => setSelectedBook(book)} className="px-3 py-1 bg-primary text-white rounded text-sm hover:bg-purple-600">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approved Books */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Published Books ({approvedBooks.length})</h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Author</th>
                <th className="px-6 py-3 text-left">Reads</th>
              </tr>
            </thead>
            <tbody>
              {approvedBooks.map(book => (
                <tr key={book.id} className="border-t border-gray-200 dark:border-gray-700">
                  <td className="px-6 py-4">{book.title}</td>
                  <td className="px-6 py-4">{book.authorName}</td>
                  <td className="px-6 py-4">{book.totalReads || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-bold mb-4">Review: {selectedBook.title}</h2>
            <div className="space-y-3 mb-6">
              <p><strong>Author:</strong> {selectedBook.authorName}</p>
              <p><strong>Type:</strong> {selectedBook.type}</p>
              <p><strong>Description:</strong> {selectedBook.description}</p>
              <p><strong>Price:</strong> {selectedBook.price === 0 ? 'Free' : `$${selectedBook.price}`}</p>
              {selectedBook.fileUrl && (
                <a href={selectedBook.fileUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">Preview Content</a>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => handleReview(selectedBook.id, 'rejected')} className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                Reject
              </button>
              <button onClick={() => handleReview(selectedBook.id, 'approved')} className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHome;