'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { LeafIcon, EmailIcon, ArrowRightIcon, UsersIcon, BuildingIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  const [userType, setUserType] = useState<'candidato' | 'empresa'>('candidato');
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-earth-50 flex">
      <div className="hidden lg:flex lg:w-1/2 relative">
        <Image 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80" 
          alt="Campo agricola" 
          fill 
          className="object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary-700/80"></div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white max-w-lg">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <LeafIcon className="w-8 h-8 text-white" />
              </div>
              <span className="text-3xl font-bold">VagasAgro</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">O Futuro do Recrutamento no Agronegocio</h1>
            <p className="text-xl text-white/80 mb-8">Conectamos os melhores profissionais do campo as maiores oportunidades do setor.</p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <p className="text-3xl font-bold">2.800+</p>
                <p className="text-white/70">Candidatos</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <p className="text-3xl font-bold">500+</p>
                <p className="text-white/70">Empresas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-600 flex items-center justify-center">
              <LeafIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-earth-800">Vagas<span className="text-primary">Agro</span></span>
          </div>

          <h2 className="text-2xl font-bold text-earth-800 mb-2">{isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}</h2>
          <p className="text-earth-500 mb-6">{isLogin ? 'Entre para acessar sua conta' : 'Cadastre-se gratuitamente'}</p>

          <div className="flex gap-2 p-1 bg-earth-100 rounded-xl mb-6">
            <button 
              onClick={() => setUserType('candidato')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${userType === 'candidato' ? 'bg-white shadow text-primary' : 'text-earth-600'}`}
            >
              <UsersIcon className="w-5 h-5" />Candidato
            </button>
            <button 
              onClick={() => setUserType('empresa')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${userType === 'empresa' ? 'bg-white shadow text-primary' : 'text-earth-600'}`}
            >
              <BuildingIcon className="w-5 h-5" />Empresa
            </button>
          </div>

          <form className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-earth-700 mb-1">{userType === 'candidato' ? 'Nome Completo' : 'Nome da Empresa'}</label>
                <input type="text" className="input-field" placeholder={userType === 'candidato' ? 'Seu nome' : 'Nome da empresa'} />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-1">Email</label>
              <input type="email" className="input-field" placeholder="seu@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-1">Senha</label>
              <input type="password" className="input-field" placeholder="Sua senha" />
            </div>
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-earth-700 mb-1">Confirmar Senha</label>
                <input type="password" className="input-field" placeholder="Confirme sua senha" />
              </div>
            )}
            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-earth-300 text-primary focus:ring-primary" />
                  <span className="text-sm text-earth-600">Lembrar-me</span>
                </label>
                <a href="#" className="text-sm text-primary hover:underline">Esqueceu a senha?</a>
              </div>
            )}
            <Link href={userType === 'candidato' ? '/candidato' : '/empresa'}>
              <Button variant="primary" fullWidth>{isLogin ? 'Entrar' : 'Criar Conta'}<ArrowRightIcon className="w-5 h-5" /></Button>
            </Link>
          </form>

          <div className="mt-6 text-center">
            <p className="text-earth-600">
              {isLogin ? 'Nao tem conta?' : 'Ja tem conta?'}{' '}
              <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-semibold hover:underline">
                {isLogin ? 'Cadastre-se' : 'Fazer login'}
              </button>
            </p>
          </div>

          <div className="mt-8 p-4 bg-primary/5 rounded-xl">
            <p className="text-sm text-earth-600 mb-2">Credenciais de demonstracao:</p>
            <p className="text-xs text-earth-500">Candidato: <strong>candidato@demo.com</strong></p>
            <p className="text-xs text-earth-500">Empresa: <strong>empresa@demo.com</strong></p>
            <p className="text-xs text-earth-500">Senha: <strong>demo123</strong></p>
          </div>

          <div className="mt-8 text-center">
            <Link href="/" className="text-earth-500 hover:text-primary text-sm">← Voltar para o site</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
