
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
// Update the import path to the correct location of Card component
import Card from '../ui/card.tsx';
// If the Card component is actually located in 'components/shared', use:
// import Card from '../components/shared/Card';
// Adjust the path according to your project structure.
// If Card is in a different location, update the path accordingly, e.g.:
// import Card from '../ui/Card';
// import Card from '../components/shared/Card';
import { useFadeIn } from '../hooks/useAnimation';

const Notices: React.FC = () => {
  const { notices, addNotice } = useData();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [ref, animationClass] = useFadeIn();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && content) {
      addNotice(title, content);
      setTitle('');
      setContent('');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold mb-6 text-dark">Notice Board</h1>
        <div className="space-y-6">
          {notices.map((notice, index) => (
            <div key={notice.id} ref={ref} className={animationClass} style={{ animationDelay: `${index * 100}ms` }}>
              <Card>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h2 className="text-xl font-bold text-primary">{notice.title}</h2>
                    <span className="text-sm text-gray-500">{notice.date}</span>
                  </div>
                  <p className="mt-2 text-gray-600">{notice.content}</p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-1">
        <div ref={ref} className={animationClass} style={{ animationDelay: '200ms' }}>
          <Card>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-dark">Post a New Notice</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
                  <textarea
                    id="content"
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-transform duration-200 hover:scale-105"
                >
                  Post Notice
                </button>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Notices;