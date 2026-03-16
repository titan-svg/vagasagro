'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, BriefcaseIcon, UsersIcon, ChartIcon, SettingsIcon, LogoutIcon, BellIcon, SearchIcon, DocumentIcon, GraduationIcon, CertificateIcon, LocationIcon, CheckIcon, ClockIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { candidates, applications, jobs } from '@/data/mockData';

export default function CandidatoPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const candidate = candidates[0];
  const myApplications = applications.filter(app => app.candidateId === candidate.id);

  return (
    <div className="min-h-screen bg-earth-50 flex">
      <aside className="w-64 bg-white border-r border-earth-100 fixed h-full">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center">
              <LeafIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-earth-800">Vagas<span className="text-primary">Agro</span></span>
          </Link>
        </div>
        <nav className="px-4 space-y-2">
          <button onClick={() => setActiveTab('overview')} className={activeTab === 'overview' ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}><ChartIcon className="w-5 h-5" />Visao Geral</button>
          <button onClick={() => setActiveTab('applications')} className={activeTab === 'applications' ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}><BriefcaseIcon className="w-5 h-5" />Candidaturas</button>
          <button onClick={() => setActiveTab('profile')} className={activeTab === 'profile' ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}><UsersIcon className="w-5 h-5" />Meu Perfil</button>
          <Link href="/vagas" className="sidebar-link"><SearchIcon className="w-5 h-5" />Buscar Vagas</Link>
          <button className="sidebar-link w-full"><SettingsIcon className="w-5 h-5" />Configuracoes</button>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-earth-100">
          <Link href="/login"><Button variant="ghost" fullWidth size="sm"><LogoutIcon className="w-4 h-4" />Sair</Button></Link>
        </div>
      </aside>

      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-earth-100 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-earth-800">Ola, {candidate.name.split(' ')[0]}!</h1>
            <p className="text-earth-500">Bem-vindo ao seu painel</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-earth-100"><BellIcon className="w-6 h-6 text-earth-600" /><span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span></button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white font-medium">{candidate.avatar}</div>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'overview' && (
            <>
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="stat-card"><div className="stat-icon bg-primary/10"><BriefcaseIcon className="w-7 h-7 text-primary" /></div><div><p className="text-earth-500 text-sm">Candidaturas</p><p className="text-2xl font-bold text-earth-800">{myApplications.length}</p></div></div>
                <div className="stat-card"><div className="stat-icon bg-accent/10"><CheckIcon className="w-7 h-7 text-accent" /></div><div><p className="text-earth-500 text-sm">Entrevistas</p><p className="text-2xl font-bold text-earth-800">{myApplications.filter(a => a.status === 'entrevista').length}</p></div></div>
                <div className="stat-card"><div className="stat-icon bg-blue-100"><DocumentIcon className="w-7 h-7 text-blue-600" /></div><div><p className="text-earth-500 text-sm">Perfil Completo</p><p className="text-2xl font-bold text-earth-800">85%</p></div></div>
                <div className="stat-card"><div className="stat-icon bg-purple-100"><SearchIcon className="w-7 h-7 text-purple-600" /></div><div><p className="text-earth-500 text-sm">Vagas Compativeis</p><p className="text-2xl font-bold text-earth-800">12</p></div></div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="card p-6">
                  <h2 className="text-lg font-semibold text-earth-800 mb-4">Vagas Recomendadas</h2>
                  <div className="space-y-4">
                    {jobs.slice(0, 3).map(job => (
                      <Link key={job.id} href={"/vaga/"+job.id}>
                        <div className="p-4 bg-earth-50 rounded-xl hover:bg-earth-100 transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium text-earth-800">{job.title}</h3>
                            {job.matchScore && <span className="badge badge-success">{job.matchScore}%</span>}
                          </div>
                          <p className="text-sm text-primary">{job.company}</p>
                          <p className="text-xs text-earth-500 mt-1">{job.location}, {job.state}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="card p-6">
                  <h2 className="text-lg font-semibold text-earth-800 mb-4">Candidaturas Recentes</h2>
                  <div className="space-y-4">
                    {myApplications.slice(0, 3).map(app => (
                      <div key={app.id} className="flex items-center justify-between p-4 bg-earth-50 rounded-xl">
                        <div>
                          <h3 className="font-medium text-earth-800">{app.jobTitle}</h3>
                          <p className="text-xs text-earth-500">{app.appliedAt}</p>
                        </div>
                        <span className={`badge ${app.status === 'entrevista' ? 'badge-success' : app.status === 'em_analise' ? 'badge-warning' : 'badge-secondary'}`}>{app.status.replace('_', ' ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'profile' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="card p-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">{candidate.avatar}</div>
                  <h2 className="text-xl font-bold text-earth-800">{candidate.name}</h2>
                  <p className="text-primary font-medium">{candidate.title}</p>
                  <p className="text-earth-500 text-sm mt-1 flex items-center justify-center gap-1"><LocationIcon className="w-4 h-4" />{candidate.location}</p>
                  <span className={`badge mt-3 ${candidate.status === 'disponivel' ? 'badge-success' : 'badge-warning'}`}>{candidate.status}</span>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="card p-6">
                  <h3 className="font-semibold text-earth-800 mb-4 flex items-center gap-2"><DocumentIcon className="w-5 h-5 text-primary" />Sobre</h3>
                  <p className="text-earth-600">{candidate.about}</p>
                </div>

                <div className="card p-6">
                  <h3 className="font-semibold text-earth-800 mb-4 flex items-center gap-2"><GraduationIcon className="w-5 h-5 text-primary" />Formacao</h3>
                  <p className="text-earth-600">{candidate.education}</p>
                  <p className="text-sm text-earth-500 mt-1">{candidate.experience} anos de experiencia</p>
                </div>

                <div className="card p-6">
                  <h3 className="font-semibold text-earth-800 mb-4 flex items-center gap-2"><CertificateIcon className="w-5 h-5 text-primary" />Habilidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill, idx) => (
                      <span key={idx} className="badge badge-secondary">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="card p-6">
                  <h3 className="font-semibold text-earth-800 mb-4">Certificacoes</h3>
                  <div className="flex flex-wrap gap-2">
                    {candidate.certifications.map((cert, idx) => (
                      <span key={idx} className="badge badge-success">{cert}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-earth-800 mb-4">Minhas Candidaturas</h2>
              <div className="space-y-4">
                {myApplications.map(app => (
                  <div key={app.id} className="p-4 border border-earth-200 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-earth-800">{app.jobTitle}</h3>
                      <span className={`badge ${app.status === 'entrevista' ? 'badge-success' : app.status === 'em_analise' ? 'badge-warning' : app.status === 'aprovado' ? 'badge-info' : 'badge-secondary'}`}>{app.status.replace('_', ' ')}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-earth-500">
                      <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{app.appliedAt}</span>
                      <span className="flex items-center gap-1">Match: <strong className="text-primary">{app.matchScore}%</strong></span>
                      {app.aiInterviewCompleted && <span className="badge badge-info">Entrevista IA Concluida</span>}
                    </div>
                    {app.aiSummary && <p className="mt-2 text-sm text-earth-600 bg-earth-50 p-3 rounded-lg">{app.aiSummary}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
