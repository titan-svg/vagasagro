'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LeafIcon, SearchIcon, LocationIcon, FilterIcon, ClockIcon, BriefcaseIcon, ArrowRightIcon, HeartIcon, ChevronDownIcon } from '@/components/ui/Icons';
import { jobs, areas, states, jobTypes } from '@/data/mockData';

export default function VagasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArea = !selectedArea || job.area === selectedArea;
    const matchesState = !selectedState || job.state === selectedState;
    const matchesType = !selectedType || job.type === selectedType;
    return matchesSearch && matchesArea && matchesState && matchesType;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedArea('');
    setSelectedState('');
    setSelectedType('');
  };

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
              <Link href="/vagas" className="text-primary font-medium">Vagas</Link>
              <Link href="/" className="text-earth-600 hover:text-primary transition-colors">Para Empresas</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login"><Button variant="ghost" size="sm">Entrar</Button></Link>
              <Link href="/login"><Button variant="primary" size="sm">Cadastrar</Button></Link>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-r from-primary to-primary-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white mb-6">Encontre sua Vaga no Agronegocio</h1>
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <SearchIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" />
                <input 
                  type="text" 
                  placeholder="Cargo, empresa ou palavra-chave" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10" 
                />
              </div>
              <div className="flex-1 relative">
                <LocationIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" />
                <select 
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="input-field pl-10 appearance-none"
                >
                  <option value="">Todos os estados</option>
                  {states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              <Button variant="primary" onClick={() => setShowFilters(!showFilters)}>
                <FilterIcon className="w-5 h-5" />Filtros
              </Button>
            </div>
            
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-earth-100 grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-earth-700 mb-1">Area de Atuacao</label>
                  <select 
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Todas as areas</option>
                    {areas.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-earth-700 mb-1">Tipo de Vaga</label>
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Todos os tipos</option>
                    {jobTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={clearFilters} className="text-primary hover:underline text-sm">Limpar filtros</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-earth-600"><strong>{filteredJobs.length}</strong> vagas encontradas</p>
          <select className="input-field w-auto">
            <option>Mais recentes</option>
            <option>Maior salario</option>
            <option>Maior match</option>
          </select>
        </div>

        <div className="grid gap-4">
          {filteredJobs.map(job => (
            <Link key={job.id} href={"/vaga/"+job.id}>
              <div className="card p-6 hover:shadow-lg transition-all border-l-4 border-l-primary">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    {job.companyLogo}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-earth-800">{job.title}</h3>
                        <p className="text-primary font-medium">{job.company}</p>
                      </div>
                      {job.matchScore && (
                        <span className="badge badge-success hidden md:block">{job.matchScore}% Match</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-earth-500">
                      <span className="flex items-center gap-1"><LocationIcon className="w-4 h-4" />{job.location}, {job.state}</span>
                      <span className="flex items-center gap-1"><BriefcaseIcon className="w-4 h-4" />{job.area}</span>
                      <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{job.postedAt}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="badge badge-secondary">{job.type.toUpperCase()}</span>
                      <span className="text-earth-800 font-semibold">{job.salary}</span>
                    </div>
                  </div>
                  <div className="flex md:flex-col items-center gap-2">
                    <Button variant="outline" size="sm">Ver Vaga<ArrowRightIcon className="w-4 h-4" /></Button>
                    <button className="p-2 hover:bg-earth-100 rounded-lg">
                      <HeartIcon className="w-5 h-5 text-earth-400" />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-2xl bg-earth-100 flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-10 h-10 text-earth-400" />
            </div>
            <h3 className="text-xl font-semibold text-earth-800 mb-2">Nenhuma vaga encontrada</h3>
            <p className="text-earth-500">Tente ajustar seus filtros de busca</p>
          </div>
        )}
      </main>
    </div>
  );
}
