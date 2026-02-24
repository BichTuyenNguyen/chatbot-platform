'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Chatbot } from '@/types/chatbot';
import { getAllChatbots, deleteChatbot } from '@/lib/storage';

export default function Dashboard() {
  const [chatbots, setChatbots] = useState<Chatbot[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setChatbots(getAllChatbots());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this chatbot?')) {
      deleteChatbot(id);
      setChatbots(getAllChatbots());
    }
  };

  const filteredChatbots = chatbots.filter(chatbot =>
    chatbot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chatbot.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Chatbot Platform
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Build and manage your chatbots
          </p>
        </div>

        {/* Actions Bar */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex-1 w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search chatbots..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <Link
            href="/builder"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg"
          >
            + Create New Chatbot
          </Link>
        </div>

        {/* Chatbots Grid */}
        {filteredChatbots.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🤖</div>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {chatbots.length === 0 ? 'No chatbots yet' : 'No chatbots found'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {chatbots.length === 0
                ? 'Get started by creating your first chatbot'
                : 'Try adjusting your search terms'}
            </p>
            {chatbots.length === 0 && (
              <Link
                href="/builder"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Create Your First Chatbot
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChatbots.map((chatbot) => (
              <div
                key={chatbot.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {chatbot.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {chatbot.description || 'No description'}
                    </p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold"
                    style={{ backgroundColor: chatbot.primaryColor }}
                  >
                    {chatbot.name.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <span className="font-medium">{chatbot.responses.length}</span> response rules
                  </p>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/chat/${chatbot.id}`}
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-center text-sm font-medium"
                  >
                    Test Chat
                  </Link>
                  <Link
                    href={`/builder?id=${chatbot.id}`}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(chatbot.id)}
                    className="px-4 py-2 border border-red-300 dark:border-red-600 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


