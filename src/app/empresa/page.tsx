'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, BriefcaseIcon, UsersIcon, ChartIcon, SettingsIcon, LogoutIcon, BellIcon, PlusIcon, SearchIcon, EyeIcon, CheckIcon, CloseIcon, ArrowRightIcon, TrendUpIcon } from '@/components/ui/Icons';
import { companies, jobs, applications, dashboardStats } from '@/data/mockData';

export default function EmpresaPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const company = companies[0];
  const companyJobs = jobs.filter(j => j.company === company.name);
  const companyApplications = applications;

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
          <button onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}><ChartIcon className="w-5 h-5" />Dashboard</button>
          <button onClick={() => setActiveTab('vagas')} className={activeTab === 'vagas' ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}><BriefcaseIcon className="w-5 h-5" />Minhas Vagas</button>
          <button onClick={() => setActiveTab('candidatos')} className={activeTab === 'candidatos' ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}><UsersIcon className="w-5 h-5" />Candidatos</button>
          <Link href="/analytics" className="sidebar-link"><TrendUpIcon className="w-5 h-5" />Analytics</Link>
          <button className="sidebar-link w-full"><SettingsIcon className="w-5 h-5" />Configuracoes</button>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-earth-100">
          <Link href="/login"><Button variant="ghost" fullWidth size="sm"><LogoutIcon className="w-4 h-4" />Sair</Button></Link>
        </div>
      </aside>

      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-earth-100 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-earth-800">{company.name}</h1>
            <p className="text-earth-500">Painel da Empresa</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-earth-100"><BellIcon className="w-6 h-6 text-earth-600" /><span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span></button>
            <Button variant="primary" size="sm"><PlusIcon className="w-4 h-4" />Nova Vaga</Button>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <>
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="stat-card"><div className="stat-icon bg-primary/10"><BriefcaseIcon className="w-7 h-7 text-primary" /></div><div><p className="text-earth-500 text-sm">Vagas Ativas</p><p className="text-2xl font-bold text-earth-800">{company.openJobs}</p></div></div>
                <div className="stat-card"><div className="stat-icon bg-accent/10"><UsersIcon className="w-7 h-7 text-accent" /></div><div><p className="text-earth-500 text-sm">Candidaturas</p><p className="text-2xl font-bold text-earth-800">{dashboardStats.totalApplications}</p></div></div>
                <div className="stat-card"><div className="stat-icon bg-blue-100"><EyeIcon className="w-7 h-7 text-blue-600" /></div><div><p className="text-earth-500 text-sm">Visualizacoes</p><p className="text-2xl font-bold text-earth-800">2.4k</p></div></div>
                <div className="stat-card"><div className="stat-icon bg-purple-100"><TrendUpIcon className="w-7 h-7 text-purple-600" /></div><div><p className="text-earth-500 text-sm">Taxa Conversao</p><p className="text-2xl font-bold text-earth-800">{dashboardStats.conversionRate}%</p></div></div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-earth-800">Candidaturas Recentes</h2>
                    <button onClick={() => setActiveTab('candidatos')} className="text-primary text-sm hover:underline">Ver todas</button>
                  </div>
                  <div className="space-y-4">
                    {companyApplications.slice(0, 4).map(app => (
                      <div key={app.id} className="flex items-center justify-between p-4 bg-earth-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white font-medium">{app.candidateName.charAt(0)}</div>
                          <div>
                            <p className="font-medium text-earth-800">{app.candidateName}</p>
                            <p className="text-xs text-earth-500">{app.jobTitle}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="badge badge-success">{app.matchScore}%</span>
                          <p className="text-xs text-earth-500 mt-1">{app.appliedAt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-earth-800">Vagas Ativas</h2>
                    <button onClick={() => setActiveTab('vagas')} className="text-primary text-sm hover:underline">Ver todas</button>
                  </div>
                  <div className="space-y-4">
                    {jobs.slice(0, 4).map(job => (
                      <div key={job.id} className="flex items-center justify-between p-4 bg-earth-50 rounded-xl">
                        <div>
                          <p className="font-medium text-earth-800">{job.title}</p>
                          <p className="text-xs text-earth-500">{job.location}, {job.state}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-earth-800">{job.applications} candidatos</p>
                          <p className="text-xs text-earth-500">{job.views} visualizacoes</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'candidatos' && (
            <div className="card overflow-hidden">
              <div className="p-6 border-b border-earth-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-earth-800">Candidatos</h2>
                  <div className="flex gap-2">
                    <select className="input-field py-2 w-auto">
                      <option>Todas as vagas</option>
                      {jobs.map(job => <option key={job.id}>{job.title}</option>)}
                    </select>
                    <select className="input-field py-2 w-auto">
                      <option>Todos os status</option>
                      <option>Pendente</option>
                      <option>Em Analise</option>
                      <option>Entrevista</option>
                      <option>Aprovado</option>
                    </select>
                  </div>
                </div>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="table-header">
                    <th className="text-left py-3 px-6">Candidato</th>
                    <th className="text-left py-3 px-6">Vaga</th>
                    <th className="text-center py-3 px-6">Match</th>
                    <th className="text-center py-3 px-6">Entrevista IA</th>
                    <th className="text-center py-3 px-6">Status</th>
                    <th className="text-center py-3 px-6">Acoes</th>
                  </tr>
                </thead>
                <tbody>
                  {companyApplications.map(app => (
                    <tr key={app.id} className="table-row">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white font-medium">{app.candidateName.charAt(0)}</div>
                          <div>
                            <p className="font-medium text-earth-800">{app.candidateName}</p>
                            <p className="text-xs text-earth-500">{app.candidateEmail}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-earth-600">{app.jobTitle}</td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-primary">{app.matchScore}%</span>
                          <div className="match-indicator w-16 mt-1"><div className="match-fill" style={{width: app.matchScore+'%'}}></div></div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        {app.aiInterviewCompleted ? <span className="badge badge-success">Concluida</span> : <span className="badge badge-secondary">Pendente</span>}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className={`badge ${app.status === 'entrevista' ? 'badge-info' : app.status === 'aprovado' ? 'badge-success' : app.status === 'em_analise' ? 'badge-warning' : 'badge-secondary'}`}>{app.status.replace('_', ' ')}</span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-2 hover:bg-earth-100 rounded-lg text-primary"><EyeIcon className="w-5 h-5" /></button>
                          <button className="p-2 hover:bg-primary/10 rounded-lg text-primary"><CheckIcon className="w-5 h-5" /></button>
                          <button className="p-2 hover:bg-red-100 rounded-lg text-red-500"><CloseIcon className="w-5 h-5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'vagas' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-earth-800">Minhas Vagas</h2>
                <Button variant="primary"><PlusIcon className="w-5 h-5" />Nova Vaga</Button>
              </div>
              {jobs.map(job => (
                <div key={job.id} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white font-bold">{job.companyLogo}</div>
                      <div>
                        <h3 className="font-semibold text-earth-800">{job.title}</h3>
                        <p className="text-sm text-earth-500">{job.location}, {job.state} - {job.type.toUpperCase()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-earth-800">{job.applications}</p>
                        <p className="text-xs text-earth-500">Candidatos</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-earth-800">{job.views}</p>
                        <p className="text-xs text-earth-500">Visualizacoes</p>
                      </div>
                      <span className={`badge ${job.status === 'aberta' ? 'badge-success' : 'badge-secondary'}`}>{job.status}</span>
                      <Button variant="outline" size="sm">Editar</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
