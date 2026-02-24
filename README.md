# Chatbot Platform

A modern web application for building and managing chatbots. Create custom chatbots with rule-based responses, customize their appearance, and test them in real-time.

## Features

- 🎨 **Chatbot Builder**: Create and configure chatbots with custom names, descriptions, colors, and welcome messages
- 📝 **Response Rules**: Define keyword-based responses with exact or contains matching
- 💬 **Live Chat Interface**: Test your chatbots in a beautiful, responsive chat interface
- 📊 **Dashboard**: View and manage all your chatbots in one place
- 🎯 **Search & Filter**: Quickly find chatbots by name or description
- 💾 **Local Storage**: All data is saved locally in your browser

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager (examples below use npm)

### Installation & Development

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To create an optimized production build:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

### Linting

Run the linter to check for code quality issues:

```bash
npm run lint
```

## Usage

1. **Create a Chatbot**: Click "Create New Chatbot" on the dashboard
2. **Configure Settings**: Set the name, description, welcome message, and primary color
3. **Add Response Rules**: Define triggers (keywords/phrases) and their corresponding responses
4. **Test Your Chatbot**: Click "Test Chat" to interact with your chatbot
5. **Edit or Delete**: Use the Edit and Delete buttons to manage your chatbots

## Project Structure

```
├── app/
│   ├── builder/          # Chatbot builder page
│   ├── chat/[id]/        # Chat interface page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Dashboard/home page
│   └── globals.css       # Global styles
├── lib/
│   ├── chatbot-engine.ts # Chatbot response logic
│   └── storage.ts        # Local storage utilities
├── types/
│   └── chatbot.ts        # TypeScript type definitions
└── package.json
```

## Technologies

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Local Storage**: Client-side data persistence

## Future Enhancements

- AI-powered responses (OpenAI, Anthropic integration)
- Rich media support (images, buttons, cards)
- Analytics and usage statistics
- Multi-language support
- Cloud deployment options
- User authentication
- Database integration

## License

MIT


