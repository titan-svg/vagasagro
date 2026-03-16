'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, BriefcaseIcon, UsersIcon, BuildingIcon, SearchIcon, LocationIcon, ArrowRightIcon, CheckIcon, StarIcon, ChartIcon, AiIcon } from '@/components/ui/Icons';
import { jobs, dashboardStats, areas, states } from '@/data/mockData';

export default function Home() {
  const features = [
    { icon: SearchIcon, title: 'Busca Inteligente', description: 'Filtros avancados por area, localizacao e tipo de vaga no agronegocio.', color: 'bg-primary/10 text-primary' },
    { icon: UsersIcon, title: 'Perfis Completos', description: 'Historico profissional, habilidades, certificacoes e experiencias detalhadas.', color: 'bg-accent/10 text-accent' },
    { icon: AiIcon, title: 'Match com IA', description: 'Sistema inteligente que conecta candidatos as vagas mais compativeis.', color: 'bg-blue-100 text-blue-600' },
    { icon: ChartIcon, title: 'Analytics', description: 'Dashboard com metricas de recrutamento e perfil dos candidatos.', color: 'bg-purple-100 text-purple-600' },
    { icon: BriefcaseIcon, title: 'Entrevista IA', description: 'Sistema automatizado de entrevistas com analise de habilidades.', color: 'bg-secondary/10 text-secondary' },
    { icon: BuildingIcon, title: 'Painel Empresas', description: 'Gestao completa de vagas, candidatos e processos seletivos.', color: 'bg-primary/10 text-primary' },
  ];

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
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/vagas" className="text-earth-600 hover:text-primary transition-colors">Vagas</Link>
              <a href="#features" className="text-earth-600 hover:text-primary transition-colors">Funcionalidades</a>
              <a href="#empresas" className="text-earth-600 hover:text-primary transition-colors">Para Empresas</a>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login"><Button variant="ghost" size="sm">Entrar</Button></Link>
              <Link href="/login"><Button variant="primary" size="sm">Cadastrar</Button></Link>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <LeafIcon className="w-4 h-4" />
                Plataforma Lider em Empregos no Agro
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-earth-900 mb-6">
                Conectamos{' '}
                <span className="bg-gradient-to-r from-primary to-primary-600 bg-clip-text text-transparent">
                  Talentos do Campo
                </span>{' '}
                as Melhores Oportunidades
              </h1>
              <p className="text-xl text-earth-600 mb-8">
                A maior plataforma de empregos especializada no agronegocio brasileiro. Encontre vagas para agronomos, veterinarios, tecnicos agricolas e muito mais.
              </p>
              
              <div className="bg-white rounded-2xl shadow-lg p-4 mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <SearchIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" />
                    <input type="text" placeholder="Cargo ou palavra-chave" className="input-field pl-10" />
                  </div>
                  <div className="flex-1 relative">
                    <LocationIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" />
                    <select className="input-field pl-10 appearance-none">
                      <option value="">Selecione o estado</option>
                      {states.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                  <Link href="/vagas"><Button variant="primary">Buscar Vagas</Button></Link>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div><p className="text-3xl font-bold text-earth-800">{dashboardStats.totalJobs}+</p><p className="text-earth-500 text-sm">Vagas Ativas</p></div>
                <div className="w-px h-12 bg-earth-200"></div>
                <div><p className="text-3xl font-bold text-earth-800">{dashboardStats.totalCandidates.toLocaleString()}+</p><p className="text-earth-500 text-sm">Candidatos</p></div>
                <div className="w-px h-12 bg-earth-200"></div>
                <div><p className="text-3xl font-bold text-earth-800">500+</p><p className="text-earth-500 text-sm">Empresas</p></div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80" alt="Agronegocio" width={600} height={450} className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><CheckIcon className="w-5 h-5 text-primary" /></div>
                      <div><p className="font-semibold text-earth-800">Match Inteligente</p><p className="text-earth-500 text-sm">IA analisa perfil x vaga</p></div>
                    </div>
                    <div className="flex gap-2"><span className="badge badge-success">92% Match</span><span className="badge badge-earth">Terra e Gado</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-y border-earth-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-earth-500 mb-6">Areas de atuacao mais procuradas</p>
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <Link key={area} href="/vagas" className="filter-chip">{area}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-earth-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-earth-800 mb-2">Vagas em Destaque</h2>
            <p className="text-earth-600">Oportunidades selecionadas para voce</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.slice(0, 6).map((job) => (
              <Link key={job.id} href={"/vaga/"+job.id}>
                <div className="job-card">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white font-bold">{job.companyLogo}</div>
                    {job.matchScore && <span className="badge badge-success">{job.matchScore}% Match</span>}
                  </div>
                  <h3 className="font-semibold text-earth-800 mb-1">{job.title}</h3>
                  <p className="text-primary font-medium text-sm mb-2">{job.company}</p>
                  <div className="flex items-center gap-4 text-sm text-earth-500 mb-3">
                    <span className="flex items-center gap-1"><LocationIcon className="w-4 h-4" />{job.location}, {job.state}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-earth-800 font-semibold">{job.salary}</span>
                    <span className="badge badge-secondary">{job.type.toUpperCase()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/vagas"><Button variant="outline">Ver Todas as Vagas<ArrowRightIcon className="w-5 h-5" /></Button></Link>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-earth-900 mb-4">Plataforma <span className="gradient-text">Completa</span> para o Agro</h2>
            <p className="text-xl text-earth-600 max-w-3xl mx-auto">Tecnologia de ponta para conectar os melhores profissionais as melhores oportunidades do agronegocio.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 hover:shadow-lg transition-shadow">
                <div className={"w-14 h-14 rounded-2xl flex items-center justify-center mb-4 " + feature.color}><feature.icon className="w-7 h-7" /></div>
                <h3 className="text-xl font-semibold text-earth-800 mb-2">{feature.title}</h3>
                <p className="text-earth-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="empresas" className="py-20 bg-gradient-to-r from-primary to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Sua Empresa Precisa de Talentos?</h2>
          <p className="text-xl text-white/80 mb-8">Publique vagas, receba candidaturas qualificadas e encontre o profissional ideal para sua operacao agricola.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login"><Button variant="accent" size="lg">Publicar Vaga Gratis<ArrowRightIcon className="w-5 h-5" /></Button></Link>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">Conhecer Planos</Button>
          </div>
        </div>
      </section>

      <footer className="bg-earth-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center"><LeafIcon className="w-6 h-6 text-white" /></div>
              <span className="text-xl font-bold text-white">Vagas<span className="text-primary">Agro</span></span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-earth-400 hover:text-white transition-colors">Termos</a>
              <a href="#" className="text-earth-400 hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="text-earth-400 hover:text-white transition-colors">Contato</a>
            </div>
            <p className="text-earth-400">© 2026 VagasAgro. Parte do ecossistema Terra e Gado.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
