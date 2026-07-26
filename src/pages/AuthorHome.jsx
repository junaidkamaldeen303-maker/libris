import React, { useState, useEffect } from 'react';
import { auth, db } from '../services/firebase';
import { collection, query, where, getDocs, addDoc, updateDoc, doc } from 'firebase/firestore';

const AuthorHome = () => {
  const [books, setBooks] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [form, setForm] = useState({
    title: '', 
    description: '', 
    type: 'novel', 
    price: 0, 
    coverUrl: '', 
    contentUrl: ''
  });

  useEffect(() => {
    fetchMyBooks();
  }, []);

  const fetchMyBooks = async () => {
    const q = query(collection(db, 'books'), where('authorId', '==', auth.currentUser?.uid));
    const snapshot = await getDocs(q);
    setBooks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setLoading(false);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      await addDoc(collection(db, 'books'), {
        title: form.title,
        description: form.description,
        type: form.type,
        price: parseFloat(form.price),
        coverImageUrl: form.coverUrl,
        fileUrl: form.contentUrl,
        authorId: auth.currentUser.uid,
        authorName: auth.currentUser.email,
        status: 'pending',
        createdAt: new Date().toISOString(),
        totalReads: 0
      });
      
      setShowUpload(false);
      setForm({ title: '', description: '', type: 'novel', price: 0, coverUrl: '', contentUrl: '' });
      fetchMyBooks();
      alert('Book submitted for review!');
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const colors = { pending: 'bg-yellow-500', approved: 'bg-green-500', rejected: 'bg-red-500', draft: 'bg-gray-500' };
    return <span className={`px-2 py-1 text-xs text-white rounded ${colors[status] || 'bg-gray-500'}`}>{status}</span>;
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Author Dashboard</h1>
        <button onClick={() => setShowUpload(true)} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-purple-600">
          + Upload New Book
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <div className="text-2xl font-bold text-primary">{books.length}</div>
          <div className="text-gray-500">Total Books</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <div className="text-2xl font-bold text-primary">{books.filter(b => b.status === 'pending').length}</div>
          <div className="text-gray-500">Pending Review</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <div className="text-2xl font-bold text-primary">{books.filter(b => b.status === 'approved').length}</div>
          <div className="text-gray-500">Approved</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <div className="text-2xl font-bold text-primary">{books.reduce((sum, b) => sum + (b.totalReads || 0), 0)}</div>
          <div className="text-gray-500">Total Reads</div>
        </div>
      </div>

      {/* Books List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left">Title</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Reads</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id} className="border-t border-gray-200 dark:border-gray-700">
                <td className="px-6 py-4">{book.title}</td>
                <td className="px-6 py-4 capitalize">{book.type}</td>
                <td className="px-6 py-4">{getStatusBadge(book.status)}</td>
                <td className="px-6 py-4">{book.totalReads || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Upload Modal - No file upload, just URLs */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Upload New Book</h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <input 
                type="text" 
                placeholder="Title" 
                value={form.title} 
                onChange={e => setForm({...form, title: e.target.value})}
                className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700" 
                required 
              />
              <textarea 
                placeholder="Description" 
                value={form.description} 
                onChange={e => setForm({...form, description: e.target.value})}
                className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700" 
                rows="3" 
                required 
              />
              <select 
                value={form.type} 
                onChange={e => setForm({...form, type: e.target.value})}
                className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
              >
                <option value="novel">Novel</option>
                <option value="textbook">Textbook</option>
                <option value="manga">Manga/Comic</option>
              </select>
              <input 
                type="number" 
                placeholder="Price (0 for free)" 
                value={form.price} 
                onChange={e => setForm({...form, price: e.target.value})}
                className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700" 
              />
              
              {/* Cover Image URL */}
              <div>
                <label className="block text-sm font-medium mb-1">Cover Image URL</label>
                <input 
                  type="url" 
                  placeholder="https://example.com/cover.jpg" 
                  value={form.coverUrl} 
                  onChange={e => setForm({...form, coverUrl: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
                />
              </div>
              
              {/* Content File URL */}
              <div>
                <label className="block text-sm font-medium mb-1">Content URL (.txt, .pdf, or .epub link)</label>
                <input 
                  type="url" 
                  placeholder="https://example.com/book.txt" 
                  value={form.contentUrl} 
                  onChange={e => setForm({...form, contentUrl: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Tip: Use a public URL like from Google Drive, Dropbox, or Project Gutenberg
                </p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowUpload(false)} 
                  className="flex-1 px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={submitting} 
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-purple-600"
                >
                  {submitting ? 'Submitting...' : 'Submit for Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthorHome;