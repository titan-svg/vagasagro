'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, BriefcaseIcon, UsersIcon, ChartIcon, SettingsIcon, LogoutIcon, TrendUpIcon, EyeIcon, LocationIcon, GraduationIcon } from '@/components/ui/Icons';
import { dashboardStats, topSkills, applicationsByState } from '@/data/mockData';

export default function AnalyticsPage() {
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
          <Link href="/empresa" className="sidebar-link"><ChartIcon className="w-5 h-5" />Dashboard</Link>
          <Link href="/empresa" className="sidebar-link"><BriefcaseIcon className="w-5 h-5" />Minhas Vagas</Link>
          <Link href="/empresa" className="sidebar-link"><UsersIcon className="w-5 h-5" />Candidatos</Link>
          <Link href="/analytics" className="sidebar-link-active"><TrendUpIcon className="w-5 h-5" />Analytics</Link>
          <button className="sidebar-link w-full"><SettingsIcon className="w-5 h-5" />Configuracoes</button>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-earth-100">
          <Link href="/login"><Button variant="ghost" fullWidth size="sm"><LogoutIcon className="w-4 h-4" />Sair</Button></Link>
        </div>
      </aside>

      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-earth-100 px-8 py-4">
          <div>
            <h1 className="text-2xl font-bold text-earth-800">Analytics</h1>
            <p className="text-earth-500">Metricas e insights do recrutamento</p>
          </div>
        </header>

        <div className="p-8">
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="stat-card">
              <div className="stat-icon bg-primary/10"><BriefcaseIcon className="w-7 h-7 text-primary" /></div>
              <div>
                <p className="text-earth-500 text-sm">Total de Vagas</p>
                <p className="text-2xl font-bold text-earth-800">{dashboardStats.totalJobs}</p>
                <p className="text-xs text-primary">+12% este mes</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon bg-accent/10"><UsersIcon className="w-7 h-7 text-accent" /></div>
              <div>
                <p className="text-earth-500 text-sm">Candidatos</p>
                <p className="text-2xl font-bold text-earth-800">{dashboardStats.totalCandidates.toLocaleString()}</p>
                <p className="text-xs text-primary">+{dashboardStats.newCandidatesWeek} esta semana</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon bg-blue-100"><TrendUpIcon className="w-7 h-7 text-blue-600" /></div>
              <div>
                <p className="text-earth-500 text-sm">Taxa de Conversao</p>
                <p className="text-2xl font-bold text-earth-800">{dashboardStats.conversionRate}%</p>
                <p className="text-xs text-primary">+2.3% vs mes anterior</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon bg-purple-100"><EyeIcon className="w-7 h-7 text-purple-600" /></div>
              <div>
                <p className="text-earth-500 text-sm">Tempo Medio Contratacao</p>
                <p className="text-2xl font-bold text-earth-800">{dashboardStats.avgTimeToHire} dias</p>
                <p className="text-xs text-earth-500">Media do setor: 28 dias</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-earth-800 mb-6 flex items-center gap-2">
                <GraduationIcon className="w-5 h-5 text-primary" />
                Habilidades Mais Procuradas
              </h2>
              <div className="space-y-4">
                {topSkills.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-earth-700">{item.skill}</span>
                      <span className="font-semibold text-earth-800">{item.count}</span>
                    </div>
                    <div className="w-full h-3 bg-earth-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-primary-400 rounded-full"
                        style={{width: (item.count / topSkills[0].count * 100) + '%'}}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-earth-800 mb-6 flex items-center gap-2">
                <LocationIcon className="w-5 h-5 text-primary" />
                Candidaturas por Estado
              </h2>
              <div className="space-y-4">
                {applicationsByState.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-earth-700">{item.state}</span>
                      <span className="font-semibold text-earth-800">{item.count} candidaturas</span>
                    </div>
                    <div className="w-full h-3 bg-earth-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-accent to-accent-400 rounded-full"
                        style={{width: (item.count / applicationsByState[0].count * 100) + '%'}}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-earth-800 mb-6">Evolucao de Candidaturas</h2>
            <div className="h-64 flex items-end justify-between gap-4">
              {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map((month, idx) => {
                const height = 30 + Math.random() * 70;
                return (
                  <div key={month} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-gradient-to-t from-primary to-primary-300 rounded-t-lg transition-all hover:from-primary-600 hover:to-primary-400"
                      style={{height: height + '%'}}
                    ></div>
                    <span className="text-xs text-earth-500 mt-2">{month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="card p-6">
              <h3 className="font-semibold text-earth-800 mb-4">Perfil dos Candidatos</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-earth-500">Experiencia Media</span>
                  <span className="font-semibold text-earth-800">5.2 anos</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Com Pos-Graduacao</span>
                  <span className="font-semibold text-earth-800">34%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Idade Media</span>
                  <span className="font-semibold text-earth-800">32 anos</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Disponibilidade Imediata</span>
                  <span className="font-semibold text-earth-800">67%</span>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-earth-800 mb-4">Origem das Candidaturas</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-earth-500">Busca Direta</span>
                  <span className="font-semibold text-primary">45%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Google</span>
                  <span className="font-semibold text-earth-800">28%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Redes Sociais</span>
                  <span className="font-semibold text-earth-800">15%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Indicacao</span>
                  <span className="font-semibold text-earth-800">12%</span>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-earth-800 mb-4">Entrevistas IA</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-earth-500">Total Realizadas</span>
                  <span className="font-semibold text-earth-800">423</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Taxa de Conclusao</span>
                  <span className="font-semibold text-primary">89%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Match Medio</span>
                  <span className="font-semibold text-earth-800">76%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Aprovacao apos IA</span>
                  <span className="font-semibold text-earth-800">52%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
