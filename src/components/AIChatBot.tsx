import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal, Input } from 'antd';
import { MessageOutlined, SendOutlined } from '@ant-design/icons';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface AIChatBotProps {
  currentLang?: string;
}

const AIChatBot: React.FC<AIChatBotProps> = () => {
  const { t, i18n } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ 
    x: window.innerWidth - (window.innerWidth > 768 ? 100 : 60),
    y: window.innerHeight - (window.innerHeight > 768 ? 100 : 60)
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dragStartPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleLanguageChange = () => {
      // Force re-render on language change
    };

    i18n.on('languageChanged', handleLanguageChange);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.target instanceof HTMLElement && e.target.closest('.ant-modal')) {
      return;
    }
    
    setIsDragging(true);
    const clientX = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? (e as React.TouchEvent).touches[0].clientY : (e as React.MouseEvent).clientY;
    
    dragStartPos.current = {
      x: clientX - position.x,
      y: clientY - position.y
    };
  };

  const handleDragMove = (e: MouseEvent | TouchEvent) => {
    if (isDragging) {
      const clientX = 'touches' in e ? (e as TouchEvent).touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? (e as TouchEvent).touches[0].clientY : (e as MouseEvent).clientY;
      
      const newX = clientX - dragStartPos.current.x;
      const newY = clientY - dragStartPos.current.y;
      
      const boundedX = Math.max(0, Math.min(window.innerWidth - 60, newX));
      const boundedY = Math.max(0, Math.min(window.innerHeight - 60, newY));
      
      setPosition({ x: boundedX, y: boundedY });
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDragMove as EventListener);
      document.addEventListener('touchmove', handleDragMove as EventListener);
      document.addEventListener('mouseup', handleDragEnd);
      document.addEventListener('touchend', handleDragEnd);
    } else {
      document.removeEventListener('mousemove', handleDragMove as EventListener);
      document.removeEventListener('touchmove', handleDragMove as EventListener);
      document.removeEventListener('mouseup', handleDragEnd);
      document.removeEventListener('touchend', handleDragEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleDragMove as EventListener);
      document.removeEventListener('touchmove', handleDragMove as EventListener);
      document.removeEventListener('mouseup', handleDragEnd);
      document.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging]);

  const getAIResponse = async (userMessage: string): Promise<string> => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('你好') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return t('ai.greetingResponse');
    }
    
    if (lowerMessage.includes('技能') || lowerMessage.includes('skill') || lowerMessage.includes('技术')) {
      return t('ai.skillsResponse');
    }
    
    if (lowerMessage.includes('项目') || lowerMessage.includes('project') || lowerMessage.includes('work')) {
      return t('ai.projectsResponse');
    }
    
    if (lowerMessage.includes('联系') || lowerMessage.includes('contact') || lowerMessage.includes('email')) {
      return t('ai.contactResponse');
    }
    
    if (lowerMessage.includes('经验') || lowerMessage.includes('experience') || lowerMessage.includes('经历')) {
      return t('ai.experienceResponse');
    }
    
    if (lowerMessage.includes('简历') || lowerMessage.includes('resume') || lowerMessage.includes('cv')) {
      return t('ai.resumeResponse');
    }
    
    return t('ai.defaultResponse');
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    const aiResponse = await getAIResponse(inputText);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: aiResponse,
      isUser: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);
  };

  const getWelcomeMessage = () => {
    return t('ai.welcomeMessage');
  };

  const showModal = () => {
    setIsModalVisible(true);
    if (messages.length === 0) {

      const welcomeMessage: Message = {
        id: 'welcome',
        content: getWelcomeMessage(),
        isUser: false,
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      <div
        className="fixed z-50 cursor-grab touch-none"
        style={{
          left: position.x,
          top: position.y,
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        onMouseDown={handleDragStart}
        onTouchStart={handleDragStart}
      >
        <Button
          type="primary"
          shape="circle"
          size="large"
          icon={<MessageOutlined className="text-xl" />}
          className="w-15 h-15 min-w-0 border-none transform transition-transform duration-200 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
          style={{
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
            transform: isDragging ? 'scale(1.1)' : 'scale(1)'
          }}
          onClick={showModal}
        />
      </div>

      <Modal
        title={
          <div className="flex items-center">
            <MessageOutlined className="text-cyan-500 mr-2" />
            <span>{t('ai.modalTitle')}</span>
          </div>
        }
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={window.innerWidth > 768 ? 500 : '90vw'}
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-500 max-h-80vh"
        styles={{ body: { padding: 0 } }}
      >
        <div className="h-96 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-xs px-4 py-2 rounded-2xl bg-gray-100 text-gray-800">
                  {message.content}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t">
            <div className="flex space-x-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('ai.inputPlaceholder')}
                className="flex-1"
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
              >
                {t('ai.sendButton')}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default AIChatBot;