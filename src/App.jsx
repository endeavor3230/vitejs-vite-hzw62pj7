import React, { useState, useEffect, useRef } from 'react';

// --- Lucide-inspired Icons (Inlined for single-file portability) ---
// We're using inline SVGs as components to match your `lucide-react` requirement
// without needing external imports.

const IconMessageSquare = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const IconBookOpen = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);

const IconFileText = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <line x1="10" y1="9" x2="8" y2="9"></line>
  </svg>
);

const IconLayoutDashboard = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="7" height="7" rx="1"></rect>
    <rect x="14" y="3" width="7" height="7" rx="1"></rect>
    <rect x="14" y="14" width="7" height="7" rx="1"></rect>
    <rect x="3" y="14" width="7" height="7" rx="1"></rect>
  </svg>
);

const IconInfo = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const IconSend = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const IconMic = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
  </svg>
);

const IconUploadCloud = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path>
    <path d="M12 12v9"></path>
    <path d="m16 16-4-4-4 4"></path>
  </svg>
);

const IconLoader2 = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className + ' animate-spin'}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
  </svg>
);

const IconCheckCircle = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const IconChevronRight = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m9 18 6-6-6-6"></path>
  </svg>
);

const IconMenu = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const IconX = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const IconPlus = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

// --- shadcn/ui-inspired Components (Built with Tailwind) ---
// We re-create the components you requested to keep this file self-contained.
// Colors are mapped to Tailwind defaults:
// Primary Navy (#0F172A) -> slate-900
// Accent Emerald (#16A34A) -> emerald-600
// Background (#F9FAFB) -> gray-50
// Text (#1E293B) -> slate-800

const Button = React.forwardRef(
  ({ className, variant, size, ...props }, ref) => {
    const variants = {
      default: 'bg-slate-900 text-white hover:bg-slate-800',
      primary: 'bg-emerald-600 text-white hover:bg-emerald-700',
      destructive: 'bg-red-600 text-white hover:bg-red-700',
      outline: 'border border-slate-300 hover:bg-slate-100',
      ghost: 'hover:bg-slate-100',
      link: 'text-slate-900 underline-offset-4 hover:underline',
    };
    const sizes = {
      default: 'h-10 px-4 py-2',
      sm: 'h-9 rounded-md px-3',
      lg: 'h-11 rounded-md px-8',
      icon: 'h-10 w-10',
    };
    const variantClass = variants[variant] || variants.default;
    const sizeClass = sizes[size] || sizes.default;

    return (
      <button
        className={`inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variantClass} ${sizeClass} ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-2xl border bg-white text-slate-900 shadow-sm ${className}`}
    {...props}
  />
));

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex flex-col space-y-1.5 p-6 ${className}`}
    {...props}
  />
));

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={`font-semibold leading-none tracking-tight ${className}`}
    {...props}
  />
));

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={`text-sm text-slate-600 ${className}`} {...props} />
));

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className}`} {...props} />
));

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex items-center p-6 pt-0 ${className}`}
    {...props}
  />
));

const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input
    className={`flex h-10 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    ref={ref}
    {...props}
  />
));

const Badge = ({ className, variant, ...props }) => {
  const variants = {
    default: 'border-transparent bg-slate-900 text-white',
    outline: 'border-slate-300 text-slate-900',
    emerald: 'border-transparent bg-emerald-100 text-emerald-800',
  };
  const variantClass = variants[variant] || variants.default;
  return (
    <div
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${variantClass} ${className}`}
      {...props}
    />
  );
};

// --- Helper Functions ---

// Converts a file to a base64 string
const fileToB64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]); // Get just the base64 data
    reader.onerror = (error) => reject(error);
  });
};

// --- Gemini API Call Function ---
// This function includes exponential backoff for retries
const callGeminiAPI = async (userQuery, retries = 3, delay = 1000) => {
  const apiKey = 'AIzaSyDhy5WhQOqFaG17XaEC4xEBc1VM40WmEHk'; // Per instruction, leave API key blank.
  const apiUrl = `https://aistudio.google.com/api-keys?projectFilter=gen-lang-client-0222522720:generateContent?key=${apiKey}`;

  // System instruction based on your project plan
  const systemPrompt =
    "You are LegalGPT, an AI assistant specializing in Pakistani law. Your role is to provide clear, concise, and simplified explanations of legal concepts, processes, and laws in Pakistan. You are not a lawyer and must not provide legal advice for specific, personal cases. Always include a disclaimer. When relevant, cite specific sections of law (e.g., Pakistan Penal Code, Family Law Ordinance). You can operate in 'Public Law Mode' (simple explanations for citizens) or 'Student Mode' (detailed academic answers). Default to 'Public Law Mode' unless asked.";

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      if (response.status === 429 && retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        return callGeminiAPI(userQuery, retries - 1, delay * 2);
      }
      throw new Error(
        `API Error: ${response.statusText} (Status: ${response.status})`
      );
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (text) {
      return text;
    } else {
      throw new Error('Invalid response structure from API.');
    }
  } catch (error) {
    if (retries > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
      return callGeminiAPI(userQuery, retries - 1, delay * 2);
    }
    console.error('Error calling Gemini API:', error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again in a moment.";
  }
};

// --- [NEW] Gemini Vision API Call for Summarizer ---
const callGeminiSummarizer = async (
  base64Data,
  mimeType,
  retries = 3,
  delay = 1000
) => {
  const apiKey = ''; // Per instruction, leave API key blank.
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  // --- MODIFICATION 1: Update prompt and define schema ---
  const responseSchema = {
    type: 'OBJECT',
    properties: {
      plainSummary: {
        type: 'STRING',
        description: 'A simple, plain-language summary of the document.',
      },
      legalContext: {
        type: 'STRING',
        description: 'Any legal context, laws, or sections cited.',
      },
      actionPoints: {
        type: 'ARRAY',
        description:
          'A list of key risks, required actions, or important points.',
        items: { type: 'STRING' },
      },
    },
    required: ['plainSummary', 'legalContext', 'actionPoints'],
  };

  const systemPrompt = `You are a legal document summarizer. Analyze the provided image of a document (which could be a court order, FIR, contract, etc.) and provide a clear, structured summary. Your response MUST be a JSON object that validates against this schema: ${JSON.stringify(
    responseSchema
  )}`;

  const userPrompt =
    'Please analyze this document image and provide the structured summary in the requested JSON format.';
  // --- END MODIFICATION 1 ---

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          { text: userPrompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
        ],
      },
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    // --- MODIFICATION 2: Add generationConfig for JSON mode ---
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: responseSchema,
    },
    // --- END MODIFICATION 2 ---
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      if (response.status === 429 && retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        return callGeminiSummarizer(
          base64Data,
          mimeType,
          retries - 1,
          delay * 2
        );
      }
      throw new Error(
        `API Error: ${response.statusText} (Status: ${response.status})`
      );
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (text) {
      // --- MODIFICATION 3: Replace regex parser with JSON.parse ---
      try {
        const parsedJson = JSON.parse(text);
        return {
          plainSummary: parsedJson.plainSummary || 'No summary found.',
          legalContext: parsedJson.legalContext || 'No context found.',
          actionPoints: parsedJson.actionPoints || ['No action points found.'],
        };
      } catch (parseError) {
        console.error(
          'Error parsing JSON response from AI:',
          parseError,
          'Raw text:',
          text
        );
        return {
          plainSummary: 'Error: AI returned an invalid format.',
          legalContext: 'Could not parse the response.',
          actionPoints: ['Please try again.'],
        };
      }
      // --- END MODIFICATION 3 ---
    } else {
      throw new Error('Invalid response structure from Vision API.');
    }
  } catch (error) {
    if (retries > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
      return callGeminiSummarizer(base64Data, mimeType, retries - 1, delay * 2);
    }
    console.error('Error calling Gemini Vision API:', error);
    return {
      plainSummary: 'Error analyzing document.',
      legalContext: 'Could not connect to the AI analysis service.',
      actionPoints: ['Please try again in a moment.'],
    };
  }
};

// --- Page Components ---

const HomePage = ({ setPage }) => {
  const exampleQuestions = [
    '“How do I file for Khulla?”',
    '“What are inheritance shares?”',
    '“How to write a will?”',
    '“My rights during an FIR?”',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % exampleQuestions.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [exampleQuestions.length]);

  return (
    <div className="flex flex-col items-center w-full px-6 py-16 md:py-24 text-center">
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight max-w-3xl">
        Understand Pakistani Law
        <br />
        <span className="text-emerald-600">Simplified by AI.</span>
      </h1>
      <p className="mt-6 text-lg text-slate-700 max-w-xl">
        Get instant, clear, and reliable answers to your legal questions. Built
        for citizens, students, and professionals in Pakistan.
      </p>

      {/* Primary Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <Button size="lg" variant="primary" onClick={() => setPage('chat')}>
          <IconMessageSquare className="w-5 h-5 mr-2" />
          Ask LegalGPT
        </Button>
        <Button size="lg" variant="outline" onClick={() => setPage('learn')}>
          <IconBookOpen className="w-5 h-5 mr-2" />
          Learn Law
        </Button>
      </div>

      {/* Example Questions Carousel */}
      <div className="mt-16 w-full max-w-2xl">
        <div className="relative h-12 overflow-hidden">
          {exampleQuestions.map((question, index) => (
            <div
              key={index}
              className="absolute w-full transition-transform duration-1000"
              style={{
                transform: `translateY(${(index - currentIndex) * 100}%)`,
              }}
            >
              <p className="text-lg text-slate-600 italic">{question}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12">
        <Badge variant="emerald">
          <IconCheckCircle className="w-4 h-4 mr-1.5" />
          Powered by AI
        </Badge>
        <Badge variant="outline">Verified by Law Graduates</Badge>
        <Badge variant="outline">Built in Pakistan</Badge>
      </div>
    </div>
  );
};

// --- [MODIFICATION 1: ChatPage persistence] ---
// ChatPage is now "dumber". It just displays messages and sends events up to App.
const ChatPage = ({
  messages,
  chatHistory,
  onSend,
  onNewChat,
  onSelectChat,
}) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    setIsLoading(true);
    await onSend(input); // Call the new onSend prop
    setInput('');
    setIsLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-80px)] w-full">
      {' '}
      {/* 80px is navbar height */}
      {/* Sidebar (Conversation History) */}
      <div className="hidden md:flex flex-col w-1/4 max-w-xs bg-gray-50 border-r border-slate-200 p-4">
        <Button variant="outline" className="w-full" onClick={onNewChat}>
          <IconPlus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
        <Input type="search" placeholder="Search history..." className="mt-4" />
        <nav className="mt-6 flex-1 overflow-y-auto">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Recent Chats
          </p>
          <ul className="space-y-1">
            {chatHistory.map((chat) => (
              <li key={chat.id}>
                <a
                  href="#"
                  className="block p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-200 truncate"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectChat(chat.id);
                  }}
                >
                  {chat.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xl p-4 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-slate-900 text-white rounded-br-none'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
                }`}
              >
                {/* We use whitespace-pre-wrap to respect newlines from the AI */}
                <p className="text-base" style={{ whiteSpace: 'pre-wrap' }}>
                  {msg.text}
                </p>
                {msg.citations && (
                  <div className="mt-4 border-t border-slate-300 pt-3">
                    <p className="text-sm font-semibold mb-2">Relevant Law:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {msg.citations.map((cite, i) => (
                        <li key={i} className="text-xs text-slate-600">
                          {cite}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
          {/* We now manage loading state locally, but it's triggered by the prop */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-xl p-4 rounded-2xl bg-white border border-slate-200 text-slate-800 rounded-bl-none">
                <IconLoader2 className="w-5 h-5 text-slate-500" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="border-t border-slate-200 bg-white p-4">
          <div className="max-w-3xl mx-auto flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <IconMic className="w-5 h-5 text-slate-600" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                alert(
                  'Document upload for chat context is not yet implemented.'
                )
              }
            >
              <IconUploadCloud className="w-5 h-5 text-slate-600" />
            </Button>
            <Input
              type="text"
              placeholder="Ask your legal question..."
              className="flex-1 h-12 text-base"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button
              size="icon"
              variant="primary"
              onClick={handleSend}
              disabled={isLoading}
            >
              <IconSend className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
// --- [END MODIFICATION 1] ---

const LearnPage = ({ setPage }) => {
  const mockCourses = [
    {
      id: 1,
      title: 'Khulla Made Simple',
      duration: '30 mins',
      price: 1000,
      desc: 'Understand the complete process from start to finish.',
    },
    {
      id: 2,
      title: 'Property & Inheritance Law',
      duration: '1.5 hours',
      price: 3500,
      desc: 'Learn about legal shares, gifts, and transfers.',
    },
    {
      id: 3,
      title: 'Understanding an FIR',
      duration: '20 mins',
      price: 1000,
      desc: 'Your rights and what to do when interacting with police.',
    },
    {
      id: 4,
      title: 'How to Write a Legal Will',
      duration: '45 mins',
      price: 2000,
      desc: 'Secure your assets and future for your family.',
    },
    {
      id: 5,
      title: 'Basics of Contract Law',
      duration: '2 hours',
      price: 5000,
      desc: 'For small business owners and freelancers.',
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900">Short Legal Courses</h1>
      <p className="mt-2 text-lg text-slate-700">
        Self-learning courses to understand complex legal topics easily.
      </p>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {mockCourses.map((course) => (
          <Card key={course.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-center mb-2">
                <Badge variant="emerald">{course.duration}</Badge>
                <span className="text-xl font-bold text-slate-900">
                  Rs {course.price}
                </span>
              </div>
              <CardTitle className="text-xl">{course.title}</CardTitle>
              <CardDescription>{course.desc}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow"></CardContent>
            <CardFooter className="gap-4">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => alert('TODO: Implement course purchase flow')}
              >
                Buy Course
              </Button>
              <Button variant="outline" className="w-full">
                Preview Lesson
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- [MODIFICATION 2: SummarizerPage] ---
// We are implementing real file upload logic in SummarizerPage.
const SummarizerPage = ({ onSummarize }) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  // This function is triggered when a file is selected
  const handleFileSelect = (event) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setError(null);
      // Automatically start analysis once file is selected
      analyzeFile(selectedFile);
    }
  };

  // This function simulates the backend analysis
  const analyzeFile = async (fileToAnalyze) => {
    if (!fileToAnalyze) return;

    // Check file type
    if (!['image/png', 'image/jpeg'].includes(fileToAnalyze.type)) {
      setError(
        'File type not supported. Please upload an image (.png or .jpg) of your document. Full PDF/DOC analysis requires a backend server.'
      );
      setFile(null);
      setFileName(null);
      return;
    }

    setIsAnalyzing(true);
    setSummary(null);
    setError(null);

    try {
      // 1. Convert file to base64
      const base64Data = await fileToB64(fileToAnalyze);

      // 2. Call the Gemini Vision API
      const result = await callGeminiSummarizer(base64Data, fileToAnalyze.type);
      setSummary(result);
      onSummarize(); // Notify App component a summary was completed
    } catch (err) {
      console.error(err);
      setError('An error occurred during analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setFileName(null);
    setIsAnalyzing(false);
    setSummary(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = null; // Reset the file input
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        className="hidden"
        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" // We still accept all, but filter in the handler
      />

      <h1 className="text-4xl font-bold text-slate-900">Document Summarizer</h1>
      <p className="mt-2 text-lg text-slate-700">
        Upload an **image** (PNG, JPG) of your contracts, court documents, or
        FIRs to get a simple summary.
      </p>

      {/* Upload Area */}
      <div className="mt-10">
        {!summary && (
          <div
            className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl p-6 text-center transition-colors ${
              isAnalyzing
                ? 'border-slate-300 bg-slate-50'
                : error
                ? 'border-red-400 bg-red-50'
                : 'border-emerald-400 bg-emerald-50'
            }`}
          >
            {isAnalyzing ? (
              <>
                <IconLoader2 className="w-12 h-12 text-emerald-600 mb-4" />
                <p className="text-xl font-semibold text-slate-800">
                  Analyzing Document...
                </p>
                <p className="text-slate-600">{fileName}</p>
              </>
            ) : (
              <>
                <IconUploadCloud
                  className={`w-12 h-12 mb-4 ${
                    error ? 'text-red-600' : 'text-emerald-600'
                  }`}
                />
                <p
                  className={`text-xl font-semibold ${
                    error ? 'text-red-800' : 'text-slate-800'
                  }`}
                >
                  {error ? 'Error' : 'Drag & drop your file here'}
                </p>
                {error ? (
                  <p className="text-red-600 mb-4 max-w-sm">{error}</p>
                ) : (
                  <p className="text-slate-600 mb-4">or</p>
                )}
                <Button
                  variant={error ? 'destructive' : 'primary'}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {error ? 'Try Another File' : 'Click to Upload Image'}
                </Button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Result Layout */}
      {summary && (
        <Card className="mt-10 transition-all duration-500 animate-fadeIn">
          <CardHeader>
            <CardTitle className="text-2xl">Analysis Complete</CardTitle>
            <CardDescription>File: {fileName}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-lg text-slate-900 mb-2">
                Summary in Plain English
              </h4>
              <p
                className="text-slate-700 leading-relaxed"
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {summary.plainSummary}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg text-slate-900 mb-2">
                Legal Context
              </h4>
              <p className="text-slate-700" style={{ whiteSpace: 'pre-wrap' }}>
                {summary.legalContext}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg text-red-600 mb-2">
                Risk or Action Points
              </h4>
              <ul className="list-disc list-inside space-y-1 text-red-700">
                {summary.actionPoints.map((point, i) => (
                  <li key={i}>{point.replace(/^- /, '')}</li>
                ))}
              </ul>
            </div>
          </CardContent>
          <CardFooter className="gap-4">
            <Button
              variant="primary"
              onClick={() => alert('TODO: Implement PDF export')}
            >
              Export as PDF
            </Button>
            <Button variant="outline" onClick={handleReset}>
              Analyze Another Document
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
};
// --- [END MODIFICATION 2] ---

// --- [MODIFICATION 3: DashboardPage] ---
// Dashboard now receives real data as props
const DashboardPage = ({ chatHistory, summariesCount }) => {
  // Calculate stats
  const questionsAnswered = chatHistory.reduce((acc, chat) => {
    // Count user messages in all chats
    return acc + chat.messages.filter((m) => m.role === 'user').length;
  }, 0);

  const recentChats = [...chatHistory].reverse().slice(0, 3); // Show 3 most recent

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900">Your Dashboard</h1>
      <p className="mt-2 text-lg text-slate-700">
        Your personalized legal hub. All your activity in one place.
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              Questions Answered{' '}
              <IconMessageSquare className="w-5 h-5 text-slate-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-emerald-600">
              {questionsAnswered}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              Documents Summarized{' '}
              <IconFileText className="w-5 h-5 text-slate-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-emerald-600">
              {summariesCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              Courses Completed{' '}
              <IconBookOpen className="w-5 h-5 text-slate-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-emerald-600">0</p>
            <p className="text-xs text-slate-500">
              Course data is not yet saved.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
        {/* Recent Chats */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Recent Chats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentChats.length > 0 ? (
              recentChats.map((chat) => (
                <a
                  key={chat.id}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100"
                >
                  <p className="text-slate-800 truncate">{chat.title}</p>
                  <IconChevronRight className="w-5 h-5 text-slate-500 flex-shrink-0" />
                </a>
              ))
            ) : (
              <p className="text-slate-500">
                No chat history yet. Ask LegalGPT a question!
              </p>
            )}
          </CardContent>
        </Card>

        {/* My Courses */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>My Courses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-slate-500">
              Purchased courses will appear here.
            </p>
            {/* Example of what it will look like
            <a href="#" onClick={(e) => e.preventDefault()} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100">
              <div>
                <p className="text-slate-800">Understanding an FIR</p>
                <p className="text-sm text-emerald-600">100% Completed</p>
              </div>
              <IconChevronRight className="w-5 h-5 text-slate-500" />
            </a>
            */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
// --- [END MODIFICATION 3] ---

const AboutPage = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900">Our Mission</h1>
      <p className="mt-4 text-2xl text-emerald-600 leading-snug">
        “To make the law understandable, affordable, and accessible to every
        Pakistani.”
      </p>

      <div className="prose prose-lg max-w-none text-slate-800 mt-10">
        <h2 className="text-2xl font-semibold text-slate-900">
          Founder's Story
        </h2>
        <p>
          As a law and Shariah student, I saw a major gap: the law was complex
          and intimidating for most people. Vital information was hidden behind
          expensive fees and dense legal texts.
        </p>
        <p>
          LegalGPT was born from a simple idea: what if we could use the power
          of AI to bridge this gap? What if we could provide clear, instant, and
          reliable legal information to everyone, from a student in a remote
          village to a business owner in a big city?
        </p>
        <p>
          This platform is our first step towards that goal. It's a tool for
          education and empowerment, designed to give you the confidence to
          understand your rights and navigate the legal world.
        </p>

        <h2 className="text-2xl font-semibold text-slate-900 mt-12">
          Contact Us
        </h2>
        <p>
          Have questions, feedback, or want to partner with us? We'd love to
          hear from you.
        </p>
        <div className="flex gap-4">
          <Button variant="primary">Contact via Email</Button>
          <Button variant="outline">Chat on WhatsApp</Button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component (Navigation) ---

const Navbar = ({ setPage, onMenuToggle }) => {
  const navItems = [
    {
      name: 'Ask LegalGPT',
      page: 'chat',
      icon: <IconMessageSquare className="w-4 h-4" />,
    },
    {
      name: 'Courses',
      page: 'learn',
      icon: <IconBookOpen className="w-4 h-4" />,
    },
    {
      name: 'Summarizer',
      page: 'summarizer',
      icon: <IconFileText className="w-4 h-4" />,
    },
    {
      name: 'Dashboard',
      page: 'dashboard',
      icon: <IconLayoutDashboard className="w-4 h-4" />,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full h-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-bold text-slate-900"
          onClick={(e) => {
            e.preventDefault();
            setPage('home');
          }}
        >
          LegalGPT<span className="text-emerald-600">.pk</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Button
              key={item.page}
              variant="ghost"
              className="text-base font-medium text-slate-700 hover:text-slate-900"
              onClick={() => setPage(item.page)}
            >
              {item.name}
            </Button>
          ))}
          <Button
            variant="ghost"
            className="text-base font-medium text-slate-700 hover:text-slate-900"
            onClick={() => setPage('about')}
          >
            About
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={onMenuToggle}>
            <IconMenu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

const MobileMenu = ({ setPage, isOpen, onClose }) => {
  const navItems = [
    {
      name: 'Home',
      page: 'home',
      icon: <IconMessageSquare className="w-5 h-5" />,
    },
    {
      name: 'Ask LegalGPT',
      page: 'chat',
      icon: <IconMessageSquare className="w-5 h-5" />,
    },
    {
      name: 'Learn Courses',
      page: 'learn',
      icon: <IconBookOpen className="w-5 h-5" />,
    },
    {
      name: 'Summarizer',
      page: 'summarizer',
      icon: <IconFileText className="w-5 h-5" />,
    },
    {
      name: 'Dashboard',
      page: 'dashboard',
      icon: <IconLayoutDashboard className="w-5 h-5" />,
    },
    { name: 'About Us', page: 'about', icon: <IconInfo className="w-5 h-5" /> },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
      onClick={onClose}
    >
      <div
        className="fixed top-0 right-0 z-50 w-full max-w-xs h-full bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">Menu</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <IconX className="w-6 h-6" />
          </Button>
        </div>
        <nav className="flex flex-col space-y-2">
          {navItems.map((item) => (
            <Button
              key={item.page}
              variant="ghost"
              className="text-lg justify-start gap-3 p-4"
              onClick={() => {
                setPage(item.page);
                onClose();
              }}
            >
              {item.icon}
              {item.name}
            </Button>
          ))}
        </nav>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">
            LegalGPT<span className="text-emerald-500">.pk</span>
          </h3>
          <p className="text-sm">Making Pakistani law accessible.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-2">Legal</h4>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Disclaimer
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-2">Contact</h4>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-slate-700 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} LegalGPT.pk. All rights reserved.
      </div>
    </footer>
  );
};

const DisclaimerModal = ({ onAccept }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <IconInfo className="w-6 h-6 text-red-600" />
            <CardTitle className="text-xl text-red-700">
              Important Disclaimer
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-base text-slate-800">
            LegalGPT provides educational information, not professional legal
            advice. The AI-generated content is for informational purposes only.
          </p>
          <p className="text-base text-slate-800">
            It is not a substitute for consultation with a licensed advocate.
            For specific legal cases and advice tailored to your situation, you
            must consult a qualified lawyer.
          </p>
          <p className="text-base text-slate-800">
            By clicking "Accept," you acknowledge that you understand and agree
            to these terms.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="primary" className="w-full" onClick={onAccept}>
            I Understand and Accept
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

// --- [MODIFICATION 4: Main App Component] ---
// This component now manages all application state and persistence.
export default function App() {
  const [page, setPage] = useState('home');
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- State Lifted Up ---
  // All chat history is stored here
  const [chatHistory, setChatHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('legalGptChatHistory');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Could not load chat history:', e);
      return [];
    }
  });

  // The ID of the currently active chat
  const [currentChatId, setCurrentChatId] = useState(null);

  // Count of summaries
  const [summariesCount, setSummariesCount] = useState(() => {
    try {
      const saved = localStorage.getItem('legalGptSummariesCount');
      return saved ? parseInt(saved, 10) : 0;
    } catch (e) {
      console.error('Could not load summaries count:', e);
      return 0;
    }
  });

  // --- Derived State ---
  // The messages for the *currently active* chat
  const currentMessages = chatHistory.find((c) => c.id === currentChatId)
    ?.messages || [
    {
      role: 'ai',
      text: 'As an AI assistant, I can provide general legal information, but this is not professional legal advice. For specific cases, please consult a licensed advocate. How can I help you today?',
    },
  ];

  // --- Persistence Effects ---
  // Save chat history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('legalGptChatHistory', JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Save summaries count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('legalGptSummariesCount', summariesCount.toString());
  }, [summariesCount]);

  // --- Event Handlers (passed down to children) ---

  const handleNewChat = () => {
    setCurrentChatId(null); // Deselect any chat
  };

  const handleSelectChat = (id) => {
    setCurrentChatId(id);
  };

  const handleSummarize = () => {
    setSummariesCount((c) => c + 1);
  };

  const handleSend = async (userQuery) => {
    const userMessage = { role: 'user', text: userQuery };
    let chatId = currentChatId;
    let newChatCreated = false;

    // If this is the start of a new chat
    if (chatId === null) {
      chatId = Date.now().toString(); // Simple unique ID
      newChatCreated = true;
      const newChat = {
        id: chatId,
        title: userQuery.substring(0, 40) + '...', // Use first 40 chars as title
        messages: [
          { role: 'ai', text: 'As an AI assistant... (See full disclaimer)' },
          userMessage,
        ],
      };
      // Add new chat to the start of the history
      setChatHistory((prev) => [newChat, ...prev]);
      setCurrentChatId(chatId);
    } else {
      // Add user message to the existing chat
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? { ...chat, messages: [...chat.messages, userMessage] }
            : chat
        )
      );
    }

    // Call the AI
    const aiResponseText = await callGeminiAPI(userQuery);
    const aiMessage = { role: 'ai', text: aiResponseText };

    // Add AI response to the chat
    setChatHistory((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? { ...chat, messages: [...chat.messages, aiMessage] }
          : chat
      )
    );
  };

  // --- Page Rendering ---
  const renderPage = () => {
    // This switch statement acts as our "router".
    switch (page) {
      case 'home':
        return <HomePage setPage={setPage} />;
      case 'chat':
        return (
          <ChatPage
            messages={currentMessages}
            chatHistory={chatHistory}
            onSend={handleSend}
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
          />
        );
      case 'learn':
        return <LearnPage setPage={setPage} />;
      case 'summarizer':
        return <SummarizerPage onSummarize={handleSummarize} />;
      case 'dashboard':
        return (
          <DashboardPage
            chatHistory={chatHistory}
            summariesCount={summariesCount}
          />
        );
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage setPage={setPage} />;
    }
  };

  if (showDisclaimer) {
    return <DisclaimerModal onAccept={() => setShowDisclaimer(false)} />;
  }

  // The main layout wraps the currently active page.
  // The font "Inter" is applied to the entire application here.
  return (
    <div
      style={{ fontFamily: 'Inter, sans-serif' }}
      className="min-h-screen flex flex-col bg-gray-50"
    >
      <Navbar
        setPage={setPage}
        onMenuToggle={() => setIsMobileMenuOpen(true)}
      />
      <MobileMenu
        setPage={setPage}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <main className="flex-grow w-full max-w-7xl mx-auto">
        {/* We add a fade-in animation to page transitions */}
        <div className="animate-fadeIn">{renderPage()}</div>
      </main>
      {/* Footer is not shown on the chat page for a better full-screen experience */}
      {page !== 'chat' && <Footer />}

      {/* A simple CSS animation defined in a style tag */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        /* Custom scrollbar for chat */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        .overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #94a3b8;
          border-radius: 3px;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
}
