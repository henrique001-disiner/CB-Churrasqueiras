'use client'

import { useState } from 'react'
import { ShoppingCart, Home, Phone, Info, ChevronLeft, ChevronRight, Grid3x3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function LojaBBQ() {
  const [cart, setCart] = useState([])
  const [bannerAtual, setBannerAtual] = useState(0)

  const banners = [
    'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/5c0fe2c9-6f64-4e59-8230-53f10fb4b763.png',
    'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/77309032-883a-4959-98d6-1cb38f98a5b7.png',
    'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/200be889-7046-4d4b-9d2e-166d7caf8aaa.png',
    'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/109a6986-88ba-4628-abdd-1942591e2bcf.png',
  ]

  const modelosGaleria = [
    {
      id: 1,
      nome: 'Modelo Executivo',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/8965307d-004e-4c82-9778-a02e2e4d6267.png',
      descricao: 'Design sofisticado para ambientes corporativos'
    },
    {
      id: 2,
      nome: 'Modelo Premium',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/84ff7aeb-684c-4f42-b7b0-42a151421376.png',
      descricao: 'Alta performance e acabamento luxuoso'
    },
    {
      id: 3,
      nome: 'Modelo Clássico',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/4bd51b29-bf5b-4d4a-a798-3787aa3bb228.png',
      descricao: 'Tradição e qualidade comprovada'
    },
    {
      id: 4,
      nome: 'Modelo Gourmet',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/388e84ac-b55a-4e4d-bbff-a1f597d83c22.png',
      descricao: 'Perfeito para chefs exigentes'
    },
    {
      id: 5,
      nome: 'Modelo Compacto',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/7692f76f-ab99-4baf-8aba-8ec55e607280.png',
      descricao: 'Ideal para espaços reduzidos'
    },
    {
      id: 6,
      nome: 'Modelo Profissional',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/ab937475-1250-460b-abaa-e1e684f0f6f1.png',
      descricao: 'Máxima capacidade e eficiência'
    },
  ]

  const produtos = [
    {
      id: 1,
      nome: 'Churrasqueira Gourmet Inox Premium',
      preco: 3899.90,
      descricao: 'Design moderno em aço inox, ideal para cozinhas gourmet. Alta durabilidade e performance.',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/a368daa8-4edf-4e9a-a400-c260818cae0f.png',
    },
    {
      id: 2,
      nome: 'Kit Churrasco Profissional',
      preco: 449.90,
      descricao: 'Conjunto completo com facas, garfo e pegador de alta qualidade.',
      imagem: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/56ba4341-ea95-4a9a-8e28-41fd859db151.png',
    },
  ]

  const adicionarAoCarrinho = (produto) => {
    setCart([...cart, produto])
  }

  const proximoBanner = () => {
    setBannerAtual((prev) => (prev + 1) % banners.length)
  }

  const bannerAnterior = () => {
    setBannerAtual((prev) => (prev - 1 + banners.length) % banners.length)
  }

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-800">
      <header className="bg-black text-white p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-bold">CB Churrasqueiras</h1>
        <nav className="flex gap-4 text-sm flex-wrap justify-center">
          <a href="#inicio" className="flex items-center gap-1 hover:text-amber-500 transition-colors"><Home size={16}/> Início</a>
          <a href="#produtos" className="flex items-center gap-1 hover:text-amber-500 transition-colors"><Info size={16}/> Produtos</a>
          <a href="#galeria" className="flex items-center gap-1 hover:text-amber-500 transition-colors"><Grid3x3 size={16}/> Galeria</a>
          <a href="#contato" className="flex items-center gap-1 hover:text-amber-500 transition-colors"><Phone size={16}/> Contato</a>
          <a href="#carrinho" className="flex items-center gap-1 hover:text-amber-500 transition-colors"><ShoppingCart size={16}/> ({cart.length})</a>
        </nav>
      </header>

      {/* Banner Carousel */}
      <section 
        id="inicio" 
        className="relative p-16 md:p-24 text-white text-center min-h-[500px] md:min-h-[600px] flex flex-col justify-center items-center overflow-hidden"
        style={{ 
          backgroundImage: `url(${banners[bannerAtual]})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          transition: 'background-image 0.5s ease-in-out'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Controles do Carousel */}
        <button 
          onClick={bannerAnterior}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
          aria-label="Banner anterior"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button 
          onClick={proximoBanner}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
          aria-label="Próximo banner"
        >
          <ChevronRight size={24} />
        </button>

        {/* Indicadores */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setBannerAtual(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === bannerAtual ? 'bg-amber-600 w-8' : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Ir para banner ${index + 1}`}
            />
          ))}
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-2xl">Churrasqueiras Premium</h2>
          <p className="text-lg md:text-2xl mb-6 drop-shadow-lg">Elegância, potência e durabilidade em um só produto.</p>
          <Button className="mt-4 bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-6 shadow-2xl transition-all hover:scale-105">
            Ver Ofertas
          </Button>
        </div>
      </section>

      {/* Galeria de Modelos */}
      <section id="galeria" className="p-8 md:p-16 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-neutral-900">Galeria de Modelos</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Conheça nossa linha completa de churrasqueiras premium. Cada modelo é projetado para oferecer a melhor experiência.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {modelosGaleria.map((modelo) => (
              <Card 
                key={modelo.id}
                className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-0"
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden bg-neutral-100">
                    <img 
                      src={modelo.imagem} 
                      alt={modelo.nome}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <h3 className="text-white font-bold text-xl mb-2">{modelo.nome}</h3>
                      <p className="text-white/90 text-sm">{modelo.descricao}</p>
                    </div>
                  </div>
                  <div className="p-4 bg-white">
                    <h3 className="font-semibold text-lg text-neutral-800">{modelo.nome}</h3>
                    <p className="text-sm text-neutral-600 mt-1">{modelo.descricao}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg transition-all hover:scale-105">
              Ver Todos os Modelos
            </Button>
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="p-8 md:p-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-neutral-900">Produtos em Destaque</h2>
            <p className="text-lg text-neutral-600">Seleção especial de churrasqueiras e acessórios</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {produtos.map((produto) => (
              <Card key={produto.id} className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-full h-80 mb-4 overflow-hidden rounded-xl bg-neutral-100 flex items-center justify-center">
                    <img 
                      src={produto.imagem} 
                      alt={produto.nome} 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-neutral-900">{produto.nome}</h3>
                  <p className="text-sm mb-3 text-neutral-600">{produto.descricao}</p>
                  <span className="text-3xl font-bold text-amber-600 mb-4">R$ {produto.preco.toFixed(2)}</span>
                  <Button onClick={() => adicionarAoCarrinho(produto)} className="bg-amber-600 hover:bg-amber-700 text-white transition-all hover:scale-105 px-8 py-6 text-lg">
                    Adicionar ao Carrinho
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout */}
      <section id="carrinho" className="p-8 md:p-16 bg-neutral-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">🛒 Seu Carrinho</h2>
          {cart.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
              <ShoppingCart size={64} className="mx-auto mb-4 text-neutral-300" />
              <p className="text-neutral-600 text-lg">Seu carrinho está vazio.</p>
              <Button className="mt-6 bg-amber-600 hover:bg-amber-700 text-white">
                <a href="#produtos">Explorar Produtos</a>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, i) => (
                <div key={i} className="flex justify-between items-center bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
                  <span className="font-medium text-lg">{item.nome}</span>
                  <span className="font-bold text-xl text-amber-600">R$ {item.preco.toFixed(2)}</span>
                </div>
              ))}
              <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
                <div className="text-right font-bold text-2xl text-neutral-900 mb-4">
                  Total: <span className="text-amber-600">R$ {cart.reduce((a, b) => a + b.preco, 0).toFixed(2)}</span>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6 transition-all hover:scale-105">
                  Finalizar Compra
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-black text-white text-center p-8 md:p-12">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">CB Churrasqueiras</h3>
          <p className="mb-6 text-neutral-300">Qualidade e tradição em cada detalhe.</p>
          <div className="flex justify-center gap-8 text-sm mb-6 flex-wrap">
            <a href="#" className="hover:text-amber-500 transition-colors">Sobre</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Contato</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Termos de Uso</a>
          </div>
          <p className="text-sm text-neutral-400">© 2025 CB Churrasqueiras - Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
