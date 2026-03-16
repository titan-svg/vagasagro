'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, LocationIcon, ClockIcon, MoneyIcon, BriefcaseIcon, CheckIcon, ArrowRightIcon, HeartIcon } from '@/components/ui/Icons';
import { jobs } from '@/data/mockData';

export default function VagaDetailPage({ params }: { params: { id: string } }) {
  const [applied, setApplied] = useState(false);
  const job = jobs.find(j => j.id === params.id) || jobs[0];

  return (
    <div className="min-h-screen bg-earth-50">
      <header className="bg-white border-b border-earth-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center">
                <LeafIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-earth-800">Vagas<span className="text-primary">Agro</span></span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/vagas"><Button variant="ghost" size="sm">Voltar</Button></Link>
              <Link href="/login"><Button variant="primary" size="sm">Entrar</Button></Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white text-2xl font-bold">
                  {job.companyLogo}
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-earth-800 mb-1">{job.title}</h1>
                  <p className="text-primary font-semibold text-lg">{job.company}</p>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-earth-500">
                    <span className="flex items-center gap-1"><LocationIcon className="w-4 h-4" />{job.location}, {job.state}</span>
                    <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{job.postedAt}</span>
                  </div>
                </div>
                {job.matchScore && (
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">{job.matchScore}%</span>
                    </div>
                    <span className="text-xs text-earth-500">Match</span>
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 bg-earth-100 px-4 py-2 rounded-xl">
                  <MoneyIcon className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-earth-800">{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 bg-earth-100 px-4 py-2 rounded-xl">
                  <BriefcaseIcon className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-earth-800">{job.type.toUpperCase()}</span>
                </div>
                <span className="badge badge-success">{job.area}</span>
              </div>

              <h2 className="text-lg font-semibold text-earth-800 mb-3">Descricao</h2>
              <p className="text-earth-600 mb-6">{job.description}</p>

              <h2 className="text-lg font-semibold text-earth-800 mb-3">Requisitos</h2>
              <ul className="space-y-2 mb-6">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-earth-600">
                    <CheckIcon className="w-5 h-5 text-primary flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>

              <h2 className="text-lg font-semibold text-earth-800 mb-3">Beneficios</h2>
              <div className="flex flex-wrap gap-2">
                {job.benefits.map((benefit, idx) => (
                  <span key={idx} className="badge badge-secondary">{benefit}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6 sticky top-24">
              <Link href="/entrevista-ia">
                <Button variant="primary" fullWidth size="lg">Candidatar-se<ArrowRightIcon className="w-5 h-5" /></Button>
              </Link>
              <button className="w-full mt-3 flex items-center justify-center gap-2 py-3 border border-earth-200 rounded-xl text-earth-600 hover:bg-earth-50">
                <HeartIcon className="w-5 h-5" />Salvar Vaga
              </button>

              <div className="mt-6 pt-6 border-t border-earth-100">
                <h3 className="font-semibold text-earth-800 mb-4">Estatisticas</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-earth-500">Visualizacoes</span>
                    <span className="font-semibold text-earth-800">{job.views}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-earth-500">Candidaturas</span>
                    <span className="font-semibold text-earth-800">{job.applications}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-earth-800 mb-4">Empresa</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white font-bold">{job.companyLogo}</div>
                <div>
                  <p className="font-semibold text-earth-800">{job.company}</p>
                  <p className="text-sm text-earth-500">{job.area}</p>
                </div>
              </div>
              <Button variant="outline" fullWidth size="sm">Ver Empresa</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
