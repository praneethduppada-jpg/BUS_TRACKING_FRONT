import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface VoiceSearchProps {
  onResult: (text: string) => void;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const VoiceSearch: React.FC<VoiceSearchProps> = ({ 
  onResult, 
  placeholder = "Say something...",
  size = 'md'
}) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        toast.success("Voice recognition started. Speak now!");
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
        toast.success(`Voice input: "${transcript}"`);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        toast.error('Voice recognition error. Please try again.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [onResult]);

  const startListening = () => {
    if (!isSupported) {
      toast.error('Voice recognition is not supported in your browser.');
      return;
    }

    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const getButtonSize = () => {
    switch (size) {
      case 'sm':
        return 'h-10 w-10';
      case 'lg':
        return 'h-16 w-16';
      default:
        return 'h-14 w-14';
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'sm':
        return 'h-4 w-4';
      case 'lg':
        return 'h-8 w-8';
      default:
        return 'h-6 w-6';
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="relative">
      <Button
        type="button"
        onClick={isListening ? stopListening : startListening}
        className={`btn-voice ${getButtonSize()} ${isListening ? 'animate-pulse-glow' : ''}`}
        disabled={!isSupported}
        title={isListening ? 'Stop listening' : 'Start voice search'}
      >
        {isListening ? (
          <MicOff className={`${getIconSize()} animate-pulse`} />
        ) : (
          <Mic className={getIconSize()} />
        )}
      </Button>
      
      {isListening && (
        <div className="absolute -inset-2 bg-accent/20 rounded-full animate-ping" />
      )}
      
      {/* Visual feedback */}
      {isListening && (
        <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-popover border border-border rounded-lg px-3 py-2 shadow-lg">
            <div className="flex items-center space-x-2">
              <Volume2 className="h-4 w-4 text-accent animate-pulse" />
              <span className="text-sm text-foreground">Listening...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};