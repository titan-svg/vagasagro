'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, AiIcon, MicIcon, PlayIcon, StopIcon, CheckIcon, ArrowRightIcon, ClockIcon } from '@/components/ui/Icons';
import { interviewQuestions } from '@/data/mockData';

export default function EntrevistaIAPage() {
  const [step, setStep] = useState<'intro' | 'interview' | 'complete'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleStartInterview = () => {
    setStep('interview');
  };

  const handleNextQuestion = () => {
    setAnswers([...answers, 'Resposta simulada do candidato...']);
    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setIsRecording(false);
    } else {
      setStep('complete');
    }
  };

  return (
    <div className="min-h-screen bg-earth-50">
      <header className="bg-white border-b border-earth-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center">
                <LeafIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-earth-800">Vagas<span className="text-primary">Agro</span></span>
            </Link>
            <div className="flex items-center gap-2">
              <AiIcon className="w-6 h-6 text-primary" />
              <span className="font-semibold text-earth-800">Entrevista com IA</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {step === 'intro' && (
          <div className="text-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center mx-auto mb-6">
              <AiIcon className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-earth-800 mb-4">Entrevista Automatizada com IA</h1>
            <p className="text-earth-600 max-w-2xl mx-auto mb-8">
              Nossa inteligencia artificial ira fazer algumas perguntas sobre sua experiencia profissional. 
              Responda de forma clara e objetiva. A entrevista dura aproximadamente 10 minutos.
            </p>
            
            <div className="card p-6 max-w-md mx-auto mb-8">
              <h3 className="font-semibold text-earth-800 mb-4">Como funciona:</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-sm">1</span>
                  </div>
                  <span className="text-earth-600">Voce recebera {interviewQuestions.length} perguntas sobre sua experiencia</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-sm">2</span>
                  </div>
                  <span className="text-earth-600">Grave suas respostas em audio ou digite</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-sm">3</span>
                  </div>
                  <span className="text-earth-600">A IA analisara suas respostas e gerara um resumo</span>
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-center gap-4 text-earth-500 mb-8">
              <span className="flex items-center gap-1"><ClockIcon className="w-5 h-5" />~10 minutos</span>
              <span className="flex items-center gap-1"><AiIcon className="w-5 h-5" />{interviewQuestions.length} perguntas</span>
            </div>

            <Button variant="primary" size="lg" onClick={handleStartInterview}>
              Iniciar Entrevista<ArrowRightIcon className="w-5 h-5" />
            </Button>
          </div>
        )}

        {step === 'interview' && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-earth-500">Pergunta {currentQuestion + 1} de {interviewQuestions.length}</p>
                <div className="w-64 h-2 bg-earth-200 rounded-full mt-2">
                  <div className="h-full bg-gradient-to-r from-primary to-primary-400 rounded-full" style={{width: ((currentQuestion + 1) / interviewQuestions.length * 100) + '%'}}></div>
                </div>
              </div>
              <span className="badge badge-secondary">{interviewQuestions[currentQuestion].category}</span>
            </div>

            <div className="card p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center flex-shrink-0">
                  <AiIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-earth-500 mb-1">Assistente VagasAgro</p>
                  <p className="text-xl text-earth-800">{interviewQuestions[currentQuestion].question}</p>
                </div>
              </div>

              <div className="border-t border-earth-100 pt-6">
                <p className="text-sm font-medium text-earth-700 mb-3">Sua resposta:</p>
                <textarea 
                  className="input-field min-h-[120px] mb-4" 
                  placeholder="Digite sua resposta aqui ou use o microfone para gravar..."
                ></textarea>
                
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => setIsRecording(!isRecording)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${isRecording ? 'bg-red-100 text-red-600' : 'bg-earth-100 text-earth-600 hover:bg-earth-200'}`}
                  >
                    {isRecording ? <><StopIcon className="w-5 h-5" />Parar Gravacao</> : <><MicIcon className="w-5 h-5" />Gravar Audio</>}
                  </button>
                  <Button variant="primary" onClick={handleNextQuestion}>
                    {currentQuestion < interviewQuestions.length - 1 ? 'Proxima Pergunta' : 'Finalizar Entrevista'}
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'complete' && (
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckIcon className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-earth-800 mb-4">Entrevista Concluida!</h1>
            <p className="text-earth-600 max-w-2xl mx-auto mb-8">
              Obrigado por completar a entrevista. Nossa IA esta analisando suas respostas e em breve 
              voce recebera um feedback. O recrutador tambem tera acesso ao resumo da sua entrevista.
            </p>

            <div className="card p-6 max-w-lg mx-auto mb-8">
              <h3 className="font-semibold text-earth-800 mb-4">Resumo da Analise (Preview)</h3>
              <div className="space-y-4 text-left">
                <div className="p-4 bg-primary/5 rounded-xl">
                  <p className="text-sm font-medium text-primary mb-1">Pontos Fortes Identificados</p>
                  <ul className="text-sm text-earth-600 space-y-1">
                    <li>• Experiencia relevante no setor</li>
                    <li>• Comunicacao clara e objetiva</li>
                    <li>• Conhecimento tecnico adequado</li>
                  </ul>
                </div>
                <div className="flex items-center justify-between p-4 bg-earth-50 rounded-xl">
                  <span className="text-earth-600">Compatibilidade com a vaga:</span>
                  <span className="text-2xl font-bold text-primary">87%</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Link href="/candidato">
                <Button variant="outline">Ver Minhas Candidaturas</Button>
              </Link>
              <Link href="/vagas">
                <Button variant="primary">Explorar Mais Vagas<ArrowRightIcon className="w-5 h-5" /></Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
