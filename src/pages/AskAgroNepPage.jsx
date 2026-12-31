import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocation } from '../contexts/LocationContext';
import { askAgricultureAI } from '../services/aiService';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  BotMessageSquare,
  Send,
  User,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  Info,
  RotateCcw
} from 'lucide-react';
import { Link } from 'react-router-dom';

const DEFAULT_MESSAGES = (isNepali) => [
  {
    id: 1,
    sender: 'ai',
    text: isNepali
      ? 'नमस्कार! म AgroNep कृषि सहायक हुँ। बाली उत्पादन, रोग तथा कीरा, मलखादको मात्रा, मौसम र बजार मूल्य सम्बन्धी तपाईंको कुनै पनि प्रश्न सोध्न सक्नुहुन्छ।'
      : 'Hello! I am the AgroNep Agriculture Assistant. Ask me anything regarding crop cultivation, pests, fertilizer doses, weather alerts, or market prices.',
    time: 'अहिले'
  }
];

export function AskAgroNepPage() {
  const { isNepali, lang } = useLanguage();
  const { location } = useLocation();

  const [messages, setMessages] = useState(() => DEFAULT_MESSAGES(isNepali));
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPrompts = isNepali ? [
    '🌱 मेरो गोलभेडाको पात पहेंलो हुँदैछ, के गर्ने?',
    '🧪 धानमा युरिया मल कति र कहिले हाल्ने?',
    '🌦️ आज विषादी स्प्रे गर्न मौसम मिल्छ?',
    '💰 आजको तरकारीको थोक बजार मूल्य कस्तो छ?',
    '🐛 मकैमा अमेरिकी फौजी कीरा नियन्त्रण कसरी गर्ने?'
  ] : [
    '🌱 My tomato leaves are turning yellow, what should I do?',
    '🧪 How much urea should I apply for rice?',
    '🌦️ Is the weather suitable for pesticide spraying today?',
    '💰 What are today wholesale vegetable prices?',
    '🐛 How to control Fall Armyworm in maize?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputText).trim();
    if (!text || loading) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const response = await askAgricultureAI(text, {
        location,
        lang,
      });

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: response.text,
        actionLink: response.actionLink,
        confidence: response.confidence,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: isNepali
            ? 'माफ गर्नुहोस्, जानकारी प्राप्त गर्न समस्या भयो। कृपया फेरि प्रयास गर्नुहोस्।'
            : 'Sorry, unable to fetch response. Please try again.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages(DEFAULT_MESSAGES(isNepali));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-agrogreen-700 flex items-center justify-center text-white shadow-sm">
            <BotMessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <span>AgroNep {isNepali ? 'कृषि सहायक' : 'Agri AI Assistant'}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
                AI Beta
              </span>
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isNepali ? 'नेपालको माटो र बाली अनुसारको प्राविधिक सल्लाह' : 'Context-aware agricultural intelligence for Nepal'}
            </p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          className="p-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition text-xs font-semibold flex items-center gap-1"
          title="Reset Chat"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isNepali ? 'नयाँ कुराकानी' : 'Reset'}</span>
        </button>
      </div>

      {/* Safety Banner */}
      <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500 dark:text-zinc-400 flex items-start gap-2">
        <ShieldAlert className="w-4 h-4 text-agrogreen-600 flex-shrink-0 mt-0.5" />
        <p>
          {isNepali
            ? 'सुरक्षा सूचना: यो एआई प्रणालीले आधिकारिक सरकारी स्रोत र NARC सिफारिसका आधारमा सामान्य मार्गनिर्देशन दिन्छ। गम्भीर बाली रोग वा विषादी प्रयोग गर्दा सधैं आधिकारिक प्राविधिकसँग प्रत्यक्ष परामर्श लिनुहोस्।'
            : 'Advisory: AgroNep AI provides guidance based on verified NARC protocols. Always verify chemical dosages with licensed agronomists.'}
        </p>
      </div>

      {/* Chat Messages Container */}
      <Card className="h-[480px] sm:h-[520px] flex flex-col justify-between p-4 sm:p-5 overflow-hidden bg-white/70 dark:bg-zinc-900/60 backdrop-blur-sm">
        
        {/* Scrollable messages history */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="w-7 h-7 rounded-xl bg-agrogreen-600 text-white flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                    <BotMessageSquare className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-sm ${
                  isAI
                    ? 'bg-zinc-100 dark:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 rounded-tl-sm'
                    : 'bg-agrogreen-600 text-white rounded-tr-sm'
                }`}>
                  <div className="whitespace-pre-line">
                    {msg.text}
                  </div>

                  {msg.actionLink && (
                    <div className="mt-3 pt-2 border-t border-zinc-200/60 dark:border-zinc-700">
                      <Link
                        to={msg.actionLink}
                        className="inline-flex items-center gap-1 font-bold text-xs text-agrogreen-700 dark:text-agrogreen-300 hover:underline"
                      >
                        <span>{isNepali ? 'थप जानकारी हेर्नुहोस्' : 'Explore related section'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}

                  <div className={`mt-1.5 text-[10px] text-right ${isAI ? 'text-zinc-400' : 'text-agrogreen-200'}`}>
                    {msg.time}
                  </div>
                </div>

                {!isAI && (
                  <div className="w-7 h-7 rounded-xl bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-200 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-zinc-400 p-2">
              <div className="w-2 h-2 rounded-full bg-agrogreen-600 animate-ping" />
              <span>{isNepali ? 'कृषि सहायक जवाफ तयार गर्दैछ...' : 'AgroNep AI is thinking...'}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Prompts */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                disabled={loading}
                className="px-2.5 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-agrogreen-50 dark:hover:bg-agrogreen-950/40 text-zinc-700 dark:text-zinc-300 text-[11px] font-medium whitespace-nowrap transition border border-zinc-200 dark:border-zinc-700"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 mt-1"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isNepali ? 'आफ्नो कृषि सम्बन्धी प्रश्न यहाँ लेख्नुहोस्...' : 'Type your farming query here...'}
              disabled={loading}
              className="flex-1 bg-zinc-50 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl px-4 py-2.5 text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
            />
            <Button
              type="submit"
              variant="primary"
              disabled={loading || !inputText.trim()}
              className="px-4 py-2.5 rounded-xl flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>

      </Card>

    </div>
  );
}
