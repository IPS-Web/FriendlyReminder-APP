"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppointmentScheduler } from './appointment-scheduler';
import { Button } from '@/components/ui/button';
import { summarizeCallNotes } from '@/ai/flows/summarize-call-notes';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';

export function AppointmentView() {
  const [chatLog, setChatLog] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleSummarize = async () => {
    if (!chatLog) return;
    setIsLoading(true);
    setError('');
    setSummary('');
    try {
      const result = await summarizeCallNotes({ callNotes: chatLog });
      if(result.summary){
        setSummary(result.summary);
      } else {
        setError('No se pudo generar el resumen.');
      }
    } catch (e) {
      console.error(e);
      setError('Ocurrió un error al generar el resumen.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Asistente de Citas</CardTitle>
          <CardDescription>
            Habla con nuestro asistente para agendar, modificar o cancelar una cita.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AppointmentScheduler onConversationEnd={setChatLog} />
        </CardContent>
      </Card>
      
      {chatLog && (
        <Card>
          <CardHeader>
            <CardTitle>Resumen de Conversación</CardTitle>
            <CardDescription>
              Genera un resumen de la conversación con el asistente.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleSummarize} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generar Resumen
            </Button>
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {summary && (
              <Textarea
                readOnly
                value={summary}
                className="min-h-[120px] bg-muted"
                aria-label="Resumen de la conversación"
              />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
