export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  state: string;
  type: 'clt' | 'pj' | 'temporario' | 'estagio';
  area: string;
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  applications: number;
  views: number;
  status: 'aberta' | 'fechada' | 'pausada';
  matchScore?: number;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  experience: number;
  education: string;
  skills: string[];
  certifications: string[];
  about: string;
  avatar: string;
  status: 'disponivel' | 'empregado' | 'buscando';
  matchScore?: number;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  sector: string;
  location: string;
  employees: string;
  description: string;
  openJobs: number;
  totalHires: number;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  appliedAt: string;
  status: 'pendente' | 'em_analise' | 'entrevista' | 'aprovado' | 'rejeitado';
  matchScore: number;
  aiInterviewCompleted: boolean;
  aiSummary?: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: string;
}

export interface DashboardStats {
  totalJobs: number;
  totalCandidates: number;
  totalApplications: number;
  conversionRate: number;
  newCandidatesWeek: number;
  avgTimeToHire: number;
}

export const areas = [
  'Agronomia',
  'Veterinaria',
  'Zootecnia',
  'Tecnico Agricola',
  'Operador de Maquinas',
  'Gestao Rural',
  'Consultoria',
  'Pecuaria',
  'Agricultura',
  'Florestal',
];

export const states = [
  'SP', 'MG', 'MT', 'MS', 'GO', 'PR', 'RS', 'SC', 'BA', 'TO', 'PA', 'MA', 'PI', 'RO', 'AC'
];

export const jobTypes = [
  { value: 'clt', label: 'CLT' },
  { value: 'pj', label: 'PJ' },
  { value: 'temporario', label: 'Temporario' },
  { value: 'estagio', label: 'Estagio' },
];

export const jobs: Job[] = [
  {
    id: 'JOB001',
    title: 'Engenheiro Agronomo Senior',
    company: 'Fazenda Santa Clara',
    companyLogo: 'FSC',
    location: 'Ribeirao Preto',
    state: 'SP',
    type: 'clt',
    area: 'Agronomia',
    salary: 'R$ 12.000 - R$ 18.000',
    description: 'Buscamos engenheiro agronomo experiente para liderar projetos de producao de soja e milho em fazenda de 5.000 hectares.',
    requirements: ['Graduacao em Agronomia', 'CREA ativo', '5+ anos de experiencia', 'Conhecimento em agricultura de precisao'],
    benefits: ['Moradia na fazenda', 'Veiculo', 'Plano de saude', 'Participacao nos lucros'],
    postedAt: '2026-03-14',
    applications: 45,
    views: 320,
    status: 'aberta',
    matchScore: 92,
  },
  {
    id: 'JOB002',
    title: 'Veterinario - Bovinos de Corte',
    company: 'Agropecuaria Tres Irmaos',
    companyLogo: 'ATI',
    location: 'Campo Grande',
    state: 'MS',
    type: 'clt',
    area: 'Veterinaria',
    salary: 'R$ 10.000 - R$ 14.000',
    description: 'Veterinario para atuar em propriedade de pecuaria de corte com 15.000 cabecas de gado Nelore.',
    requirements: ['Graduacao em Veterinaria', 'CRMV ativo', 'Experiencia com bovinos', 'Disponibilidade para residir na fazenda'],
    benefits: ['Moradia', 'Alimentacao', 'Plano de saude', '13o e ferias'],
    postedAt: '2026-03-12',
    applications: 28,
    views: 185,
    status: 'aberta',
    matchScore: 85,
  },
  {
    id: 'JOB003',
    title: 'Tecnico Agricola',
    company: 'Cooperativa AgroVida',
    companyLogo: 'CAV',
    location: 'Londrina',
    state: 'PR',
    type: 'clt',
    area: 'Tecnico Agricola',
    salary: 'R$ 4.500 - R$ 6.000',
    description: 'Tecnico para assistencia aos cooperados em manejo de culturas de graos.',
    requirements: ['Tecnico em Agropecuaria', 'CFT ativo', 'CNH B', 'Experiencia em extensao rural'],
    benefits: ['Vale alimentacao', 'Plano odontologico', 'Seguro de vida'],
    postedAt: '2026-03-10',
    applications: 62,
    views: 412,
    status: 'aberta',
    matchScore: 78,
  },
  {
    id: 'JOB004',
    title: 'Operador de Colheitadeira',
    company: 'Grupo Bom Futuro',
    companyLogo: 'GBF',
    location: 'Sorriso',
    state: 'MT',
    type: 'temporario',
    area: 'Operador de Maquinas',
    salary: 'R$ 5.000 - R$ 7.000',
    description: 'Operador para safra 2026. Colheitadeiras John Deere e Case.',
    requirements: ['CNH D', 'Experiencia com colheitadeiras', 'Disponibilidade para safra'],
    benefits: ['Alojamento', 'Alimentacao', 'Hora extra'],
    postedAt: '2026-03-08',
    applications: 89,
    views: 567,
    status: 'aberta',
  },
  {
    id: 'JOB005',
    title: 'Gerente de Fazenda',
    company: 'SLC Agricola',
    companyLogo: 'SLC',
    location: 'Luis Eduardo Magalhaes',
    state: 'BA',
    type: 'clt',
    area: 'Gestao Rural',
    salary: 'R$ 20.000 - R$ 30.000',
    description: 'Gerente para unidade de 25.000 hectares. Responsavel por toda operacao agricola.',
    requirements: ['Superior em Agronomia ou Administracao', '10+ anos de experiencia', 'Gestao de equipes', 'Ingles avancado'],
    benefits: ['Casa na fazenda', 'Veiculos', 'Bonus anual', 'Plano de saude familia'],
    postedAt: '2026-03-05',
    applications: 34,
    views: 445,
    status: 'aberta',
    matchScore: 95,
  },
  {
    id: 'JOB006',
    title: 'Consultor de Nutricao Animal',
    company: 'Nutricorp Brasil',
    companyLogo: 'NCB',
    location: 'Uberlandia',
    state: 'MG',
    type: 'pj',
    area: 'Consultoria',
    salary: 'R$ 15.000 - R$ 22.000',
    description: 'Consultor para atendimento de clientes em nutricao de bovinos de leite e corte.',
    requirements: ['Veterinaria ou Zootecnia', 'Pos-graduacao em nutricao animal', 'Carro proprio', 'Disponibilidade para viagens'],
    benefits: ['Comissao sobre vendas', 'Ajuda de custo combustivel', 'Notebook'],
    postedAt: '2026-03-01',
    applications: 19,
    views: 234,
    status: 'aberta',
  },
];

export const candidates: Candidate[] = [
  {
    id: 'CAND001',
    name: 'Carlos Alberto Mendes',
    email: 'carlos.mendes@email.com',
    phone: '(11) 99876-5432',
    location: 'Ribeirao Preto, SP',
    title: 'Engenheiro Agronomo',
    experience: 8,
    education: 'Mestrado em Fitotecnia - ESALQ/USP',
    skills: ['Agricultura de Precisao', 'Manejo Integrado', 'Gestao de Equipes', 'Excel Avancado'],
    certifications: ['CREA/SP', 'Certificacao em Drones Agricolas'],
    about: 'Profissional apaixonado pelo agronegocio com experiencia em grandes propriedades de graos.',
    avatar: 'CAM',
    status: 'buscando',
    matchScore: 92,
  },
  {
    id: 'CAND002',
    name: 'Ana Paula Rodrigues',
    email: 'ana.rodrigues@email.com',
    phone: '(67) 99123-4567',
    location: 'Campo Grande, MS',
    title: 'Medica Veterinaria',
    experience: 6,
    education: 'Especializacao em Reproducao Bovina - UFMS',
    skills: ['Reproducao Animal', 'Sanidade', 'IATF', 'Ultrassonografia'],
    certifications: ['CRMV/MS', 'Certificacao em Ultrassom'],
    about: 'Veterinaria especializada em reproducao bovina com foco em melhoramento genetico.',
    avatar: 'APR',
    status: 'disponivel',
    matchScore: 88,
  },
  {
    id: 'CAND003',
    name: 'Roberto Silva Junior',
    email: 'roberto.silva@email.com',
    phone: '(65) 99234-5678',
    location: 'Cuiaba, MT',
    title: 'Operador de Maquinas',
    experience: 12,
    education: 'Tecnico em Mecanica - SENAI',
    skills: ['Colheitadeira', 'Plantadeira', 'Manutencao Preventiva', 'GPS Agricola'],
    certifications: ['CNH D', 'NR-11', 'NR-12'],
    about: 'Operador experiente com conhecimento em todas as marcas de maquinas agricolas.',
    avatar: 'RSJ',
    status: 'empregado',
    matchScore: 75,
  },
  {
    id: 'CAND004',
    name: 'Mariana Costa Santos',
    email: 'mariana.costa@email.com',
    phone: '(43) 99345-6789',
    location: 'Londrina, PR',
    title: 'Tecnica Agricola',
    experience: 4,
    education: 'Tecnico em Agropecuaria - IFPR',
    skills: ['Extensao Rural', 'Analise de Solo', 'Manejo de Pragas', 'Atendimento ao Produtor'],
    certifications: ['CFT', 'CNH B'],
    about: 'Tecnica dedicada com experiencia em cooperativas e atendimento ao produtor rural.',
    avatar: 'MCS',
    status: 'disponivel',
    matchScore: 82,
  },
];

export const companies: Company[] = [
  { id: 'COMP001', name: 'Fazenda Santa Clara', logo: 'FSC', sector: 'Producao de Graos', location: 'Ribeirao Preto, SP', employees: '50-100', description: 'Producao de soja, milho e algodao em 5.000 hectares.', openJobs: 3, totalHires: 12 },
  { id: 'COMP002', name: 'Agropecuaria Tres Irmaos', logo: 'ATI', sector: 'Pecuaria de Corte', location: 'Campo Grande, MS', employees: '100-250', description: 'Cria, recria e engorda de bovinos Nelore.', openJobs: 2, totalHires: 8 },
  { id: 'COMP003', name: 'SLC Agricola', logo: 'SLC', sector: 'Producao de Graos', location: 'Porto Alegre, RS', employees: '1000+', description: 'Uma das maiores produtoras de graos do Brasil.', openJobs: 15, totalHires: 145 },
  { id: 'COMP004', name: 'Cooperativa AgroVida', logo: 'CAV', sector: 'Cooperativa', location: 'Londrina, PR', employees: '250-500', description: 'Cooperativa com 5.000 associados produtores de graos.', openJobs: 5, totalHires: 34 },
];

export const applications: Application[] = [
  { id: 'APP001', jobId: 'JOB001', jobTitle: 'Engenheiro Agronomo Senior', candidateId: 'CAND001', candidateName: 'Carlos Alberto Mendes', candidateEmail: 'carlos.mendes@email.com', appliedAt: '2026-03-15', status: 'entrevista', matchScore: 92, aiInterviewCompleted: true, aiSummary: 'Candidato demonstrou excelente conhecimento tecnico e experiencia compativel.' },
  { id: 'APP002', jobId: 'JOB002', jobTitle: 'Veterinario - Bovinos de Corte', candidateId: 'CAND002', candidateName: 'Ana Paula Rodrigues', candidateEmail: 'ana.rodrigues@email.com', appliedAt: '2026-03-14', status: 'em_analise', matchScore: 88, aiInterviewCompleted: true, aiSummary: 'Otimo perfil para a vaga. Especializacao em reproducao e altamente compativel.' },
  { id: 'APP003', jobId: 'JOB003', jobTitle: 'Tecnico Agricola', candidateId: 'CAND004', candidateName: 'Mariana Costa Santos', candidateEmail: 'mariana.costa@email.com', appliedAt: '2026-03-13', status: 'pendente', matchScore: 82, aiInterviewCompleted: false },
  { id: 'APP004', jobId: 'JOB004', jobTitle: 'Operador de Colheitadeira', candidateId: 'CAND003', candidateName: 'Roberto Silva Junior', candidateEmail: 'roberto.silva@email.com', appliedAt: '2026-03-12', status: 'aprovado', matchScore: 75, aiInterviewCompleted: true, aiSummary: 'Vasta experiencia operacional. Recomendado para contratacao.' },
];

export const interviewQuestions: InterviewQuestion[] = [
  { id: 'Q001', question: 'Conte-nos sobre sua experiencia mais relevante na area agricola.', category: 'Experiencia' },
  { id: 'Q002', question: 'Como voce lida com situacoes de pressao durante a safra?', category: 'Comportamental' },
  { id: 'Q003', question: 'Qual foi seu maior desafio profissional e como o superou?', category: 'Comportamental' },
  { id: 'Q004', question: 'Quais tecnologias agricolas voce domina?', category: 'Tecnico' },
  { id: 'Q005', question: 'Como voce se mantem atualizado sobre as novidades do setor?', category: 'Desenvolvimento' },
];

export const dashboardStats: DashboardStats = {
  totalJobs: 156,
  totalCandidates: 2847,
  totalApplications: 892,
  conversionRate: 18.5,
  newCandidatesWeek: 124,
  avgTimeToHire: 21,
};

export const topSkills = [
  { skill: 'Agronomia', count: 845 },
  { skill: 'Operacao de Maquinas', count: 623 },
  { skill: 'Veterinaria', count: 412 },
  { skill: 'Gestao Rural', count: 356 },
  { skill: 'Tecnico Agricola', count: 298 },
];

export const applicationsByState = [
  { state: 'MT', count: 234 },
  { state: 'GO', count: 189 },
  { state: 'SP', count: 156 },
  { state: 'MS', count: 134 },
  { state: 'PR', count: 98 },
  { state: 'MG', count: 81 },
];
