"use client";

import { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot } from 'lucide-react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

const businessName = "Recordatorios & Bienestar";

const botResponses: Record<string, string | string[]> = {
  default: "No estoy seguro de entender. Puedes intentar agendar, modificar o cancelar una cita.",
  introduction: `Hola, soy el asistente de ${businessName}. ¿Cómo puedo ayudarte hoy? Puedes agendar, modificar o cancelar una cita.`,
  agendar: [
    "Claro, ¿qué tipo de servicio te gustaría agendar?",
    "Perfecto. ¿Tienes alguna fecha u hora de preferencia?",
    "Para confirmar, ¿me puedes dar tu nombre completo y número de teléfono?",
    "¡Genial! Tu cita para un ' chequeo de bienestar' ha sido agendada para el '15 de Julio a las 10:00 AM'. ¿Hay algo más en lo que pueda ayudarte?"
  ],
  modificar: [
    "Entendido. Para buscar tu cita, ¿me puedes decir tu nombre y número de teléfono?",
    "Encontré tu cita. ¿Qué te gustaría cambiar, el servicio, la fecha o la hora?",
    "Tengo disponibilidad el '16 de Julio a las 11:00 AM'. ¿Te funciona?",
    "Listo, tu cita ha sido reagendada. ¿Algo más?"
  ],
  cancelar: [
    "Claro. ¿Me puedes dar tu nombre y número de teléfono para encontrar tu cita?",
    "He cancelado tu cita. Si deseas volver a agendar en el futuro, no dudes en contactarnos. ¿Hay algo más?"
  ]
};

type FlowName = 'agendar' | 'modificar' | 'cancelar';

interface AppointmentSchedulerProps {
  onConversationEnd: (log: string) => void;
}

export function AppointmentScheduler({ onConversationEnd }: AppointmentSchedulerProps) {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: botResponses.introduction }
  ]);
  const [input, setInput] = useState('');
  const [flow, setFlow] = useState<{name: FlowName, step: number} | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { sender: 'user', text: input };
    let currentFlow = flow;

    let botResponseText = botResponses.default as string;

    if (currentFlow) {
        const responses = botResponses[currentFlow.name] as string[];
        if(currentFlow.step < responses.length) {
            botResponseText = responses[currentFlow.step];
            if (currentFlow.step === responses.length - 1) { // end of flow
                currentFlow = null;
            } else {
                currentFlow = { ...currentFlow, step: currentFlow.step + 1 };
            }
        }
    } else {
        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('agendar') || lowerInput.includes('nueva cita')) {
            currentFlow = { name: 'agendar', step: 1 };
            botResponseText = (botResponses.agendar as string[])[0];
        } else if (lowerInput.includes('modificar') || lowerInput.includes('cambiar')) {
            currentFlow = { name: 'modificar', step: 1 };
            botResponseText = (botResponses.modificar as string[])[0];
        } else if (lowerInput.includes('cancelar')) {
            currentFlow = { name: 'cancelar', step: 1 };
            botResponseText = (botResponses.cancelar as string[])[0];
        }
    }
    
    const botMessage: Message = { sender: 'bot', text: botResponseText };
    const newMessages = [...messages, userMessage, botMessage];
    
    setMessages(newMessages);
    setFlow(currentFlow);
    setInput('');
    
    if(!currentFlow) {
      const log = newMessages.map(m => `${m.sender === 'user' ? 'Cliente' : 'Asistente'}: ${m.text}`).join('\n');
      onConversationEnd(log);
    }
  };

  return (
    <div className="flex flex-col h-[60vh] border rounded-lg">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex items-end gap-2 ${message.sender === 'user' ? 'justify-end' : ''}`}>
              {message.sender === 'bot' && <Avatar className="h-8 w-8 bg-primary text-primary-foreground"><AvatarFallback><Bot size={20} /></AvatarFallback></Avatar>}
              <div className={`rounded-lg px-4 py-2 max-w-[80%] ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-background">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe tu mensaje..."
            aria-label="Mensaje para el asistente"
          />
          <Button onClick={handleSend} size="icon" aria-label="Enviar mensaje">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
