'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Chatbot, ChatbotResponse } from '@/types/chatbot';
import { getChatbotById, saveChatbot, generateId } from '@/lib/storage';

export default function Builder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chatbotId = searchParams.get('id');

  const [chatbot, setChatbot] = useState<Chatbot>({
    id: generateId(),
    name: '',
    description: '',
    welcomeMessage: 'Hello! How can I help you today?',
    primaryColor: '#6366f1',
    responses: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const [newResponse, setNewResponse] = useState<Omit<ChatbotResponse, 'id'>>({
    trigger: '',
    response: '',
    type: 'contains',
  });

  useEffect(() => {
    if (chatbotId) {
      const existing = getChatbotById(chatbotId);
      if (existing) {
        setChatbot(existing);
      }
    }
  }, [chatbotId]);

  const handleSave = () => {
    if (!chatbot.name.trim()) {
      alert('Please enter a chatbot name');
      return;
    }

    saveChatbot(chatbot);
    router.push('/');
  };

  const handleAddResponse = () => {
    if (!newResponse.trigger.trim() || !newResponse.response.trim()) {
      alert('Please fill in both trigger and response');
      return;
    }

    setChatbot({
      ...chatbot,
      responses: [
        ...chatbot.responses,
        {
          ...newResponse,
          id: generateId(),
        },
      ],
    });

    setNewResponse({
      trigger: '',
      response: '',
      type: 'contains',
    });
  };

  const handleDeleteResponse = (id: string) => {
    setChatbot({
      ...chatbot,
      responses: chatbot.responses.filter(r => r.id !== id),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            href="/"
            className="text-indigo-600 dark:text-indigo-400 hover:underline mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {chatbotId ? 'Edit Chatbot' : 'Create New Chatbot'}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Configure your chatbot's settings and responses
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Basic Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Chatbot Name *
                  </label>
                  <input
                    type="text"
                    value={chatbot.name}
                    onChange={(e) => setChatbot({ ...chatbot, name: e.target.value })}
                    placeholder="My Awesome Chatbot"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>
                  <textarea
                    value={chatbot.description}
                    onChange={(e) => setChatbot({ ...chatbot, description: e.target.value })}
                    placeholder="A helpful assistant for..."
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Welcome Message
                  </label>
                  <input
                    type="text"
                    value={chatbot.welcomeMessage}
                    onChange={(e) => setChatbot({ ...chatbot, welcomeMessage: e.target.value })}
                    placeholder="Hello! How can I help you?"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Primary Color
                  </label>
                  <div className="flex gap-4 items-center">
                    <input
                      type="color"
                      value={chatbot.primaryColor}
                      onChange={(e) => setChatbot({ ...chatbot, primaryColor: e.target.value })}
                      className="w-16 h-10 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={chatbot.primaryColor}
                      onChange={(e) => setChatbot({ ...chatbot, primaryColor: e.target.value })}
                      className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Response Rules */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Response Rules
              </h2>

              {/* Add New Response */}
              <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Trigger (keyword/phrase)
                  </label>
                  <input
                    type="text"
                    value={newResponse.trigger}
                    onChange={(e) => setNewResponse({ ...newResponse, trigger: e.target.value })}
                    placeholder="hello, hi, help"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Response
                  </label>
                  <textarea
                    value={newResponse.response}
                    onChange={(e) => setNewResponse({ ...newResponse, response: e.target.value })}
                    placeholder="Hello! How can I assist you?"
                    rows={2}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex gap-3 items-center">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Match type:
                  </label>
                  <select
                    value={newResponse.type}
                    onChange={(e) => setNewResponse({ ...newResponse, type: e.target.value as 'exact' | 'contains' })}
                    className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="contains">Contains</option>
                    <option value="exact">Exact Match</option>
                  </select>
                  <button
                    onClick={handleAddResponse}
                    className="ml-auto px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                  >
                    Add Rule
                  </button>
                </div>
              </div>

              {/* Existing Responses */}
              <div className="space-y-3">
                {chatbot.responses.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">
                    No response rules yet. Add one above.
                  </p>
                ) : (
                  chatbot.responses.map((response) => (
                    <div
                      key={response.id}
                      className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex items-start justify-between gap-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            "{response.trigger}"
                          </span>
                          <span className="text-xs px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded">
                            {response.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          → {response.response}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteResponse(response.id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Save Button */}
            <div className="flex gap-4">
              <button
                onClick={handleSave}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg"
              >
                Save Chatbot
              </button>
              <Link
                href="/"
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Cancel
              </Link>
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Preview
              </h2>
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <div
                  className="p-4 text-white"
                  style={{ backgroundColor: chatbot.primaryColor }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}
                    >
                      {chatbot.name.charAt(0).toUpperCase() || 'C'}
                    </div>
                    <div>
                      <div className="font-semibold">
                        {chatbot.name || 'Chatbot Name'}
                      </div>
                      <div className="text-sm opacity-90">Online</div>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 min-h-[200px]">
                  <div className="mb-3">
                    <div className="inline-block px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm max-w-[80%]">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {chatbot.welcomeMessage || 'Welcome message...'}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
                    {chatbot.responses.length} response rule{chatbot.responses.length !== 1 ? 's' : ''} configured
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


