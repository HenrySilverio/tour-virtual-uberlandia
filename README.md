# Tour Virtual Interativo da História de Uberlândia

Uma ferramenta cultural acessível desenvolvida em Next.js + TailwindCSS para promover a preservação e difusão da história de Uberlândia através de um tour virtual pelos principais pontos turísticos da cidade.

## 🎯 Objetivo

O site foi desenvolvido como uma ferramenta cultural acessível que promove a preservação e difusão da história de Uberlândia, conectando as pessoas com seu patrimônio cultural através de uma experiência digital moderna e responsiva.

## ✨ Características

- **Tema Escuro Moderno**: Interface elegante com design dark mode
- **Responsivo**: Otimizado para desktop, tablet e mobile (mobile-first)
- **Acessível**: Desenvolvido seguindo princípios de acessibilidade web
- **Interativo**: Navegação intuitiva e experiência de usuário fluida
- **Histórico**: Conteúdo baseado em pesquisa histórica real sobre Uberlândia

## 🏛️ Pontos Turísticos Incluídos

### 1. Museu Municipal (Palácio dos Leões)
- **Construído**: 1917
- **Arquiteto**: Cypriano D'el Fávero
- **Localização**: Praça Clarimundo Carneiro, região central
- **História**: Abrigou a Prefeitura até 1966 e a Câmara até 1993, transformado em museu em 1994

### 2. Teatro Municipal
- **Construído**: 2012
- **Arquiteto**: Oscar Niemeyer (projeto de 1989)
- **Localização**: Av. Rondon Pacheco, 7070
- **História**: Ícone arquitetônico e cultural da cidade, consolidando Uberlândia como centro cultural

### 3. Mercado Municipal
- **Construído**: 1944
- **Localização**: Rua Olegário Maciel, 255
- **História**: Centro do comércio local até 1977, revitalizado em 2009 com Espaço Cultural

## 🛠️ Tecnologias Utilizadas

- **Framework**: Next.js 15.5.0 (Pages Router)
- **Linguagem**: TypeScript
- **Estilização**: TailwindCSS
- **Ícones**: Lucide React
- **Timeline**: React Vertical Timeline Component
- **Deploy**: Vercel/Firebase Hosting
- **Otimização**: Next.js Image Optimization

## 📁 Estrutura do Projeto

```
tour-virtual-uberlandia/
├── public/
│   └── images/                 # Imagens dos pontos turísticos
├── src/
│   ├── components/            # Componentes reutilizáveis
│   │   ├── Layout.tsx         # Layout principal com navegação
│   │   ├── TouristSpotCard.tsx # Card dos pontos turísticos
│   │   └── Timeline.tsx       # Componente de linha do tempo
│   ├── data/                  # Dados estruturados
│   │   ├── touristSpots.ts    # Informações dos pontos turísticos
│   │   └── timeline.ts        # Eventos históricos
│   ├── pages/                 # Páginas do Next.js
│   │   ├── _app.tsx           # Configuração global
│   │   ├── index.tsx          # Página inicial
│   │   ├── linha-do-tempo.tsx # Página da linha do tempo
│   │   └── pontos-turisticos/ # Páginas dos pontos turísticos
│   ├── styles/                # Estilos globais
│   └── types/                 # Definições TypeScript
├── tailwind.config.ts         # Configuração do Tailwind
├── next.config.js            # Configuração do Next.js
└── package.json              # Dependências e scripts
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]
cd tour-virtual-uberlandia

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run dev

# Acesse http://localhost:3000
```

### Build para Produção
```bash
# Gere build otimizado
npm run build

# Para export estático
npm run build && npm run export
```

## 📱 Páginas e Funcionalidades

### Página Inicial (`/`)
- Hero section com apresentação do projeto
- Cards de funcionalidades (Pontos Turísticos, Linha do Tempo, etc.)
- Seção sobre o projeto e objetivos
- Call-to-action para iniciar o tour

### Pontos Turísticos (`/pontos-turisticos`)
- Grid responsivo com cards dos pontos turísticos
- Informações resumidas de cada local
- Links para páginas detalhadas

### Detalhes dos Pontos (`/pontos-turisticos/[id]`)
- Imagem em destaque do local
- Informações históricas detalhadas
- Sidebar com dados técnicos
- Seção para vídeos (preparada para futuras implementações)
- Links para outros pontos turísticos

### Linha do Tempo (`/linha-do-tempo`)
- Categorização dos eventos históricos
- Timeline interativa (em desenvolvimento)
- Estatísticas históricas
- Marcos temporais importantes

## 🎨 Design System

### Cores Principais
- **Background**: Gray-900 (#111827)
- **Cards**: Gray-800 (#1F2937)
- **Accent**: Blue-400 (#60A5FA)
- **Text**: White/Gray-300

### Tipografia
- **Headings**: Font-bold, tamanhos responsivos
- **Body**: Font-normal, line-height otimizado
- **Hierarchy**: Uso consistente de tamanhos e pesos

### Componentes
- Cards com hover effects
- Botões com estados interativos
- Navegação responsiva com menu mobile
- Layout flexível e grid system

## 📊 Métricas de Performance

- **First Load JS**: ~110 kB (shared)
- **Páginas estáticas**: Todas pré-renderizadas
- **Otimização de imagens**: Next.js Image component
- **SEO**: Meta tags otimizadas para cada página

## 🔧 Configurações Importantes

### Next.js Config
```javascript
const nextConfig = {
  output: 'export',        // Para deploy estático
  trailingSlash: true,     # URLs com trailing slash
  images: {
    unoptimized: true      # Para export estático
  }
}
```

### Tailwind Config
- Configurado para src/pages e src/components
- Tema personalizado com cores do projeto
- Responsividade mobile-first

## 🌐 Deploy

O projeto está configurado para deploy estático e pode ser hospedado em:
- **Vercel** (recomendado para Next.js)
- **Firebase Hosting**
- **Netlify**
- **GitHub Pages**

### Comandos de Deploy
```bash
# Build para produção
npm run build

# Deploy automático (Vercel)
vercel --prod

# Deploy manual (copiar pasta out/)
cp -r out/* /caminho/do/servidor/
```

## 🔮 Futuras Implementações

### Funcionalidades Planejadas
- [ ] Timeline interativa completa com React Vertical Timeline
- [ ] Tours virtuais 360° dos pontos turísticos
- [ ] Integração com vídeos do YouTube
- [ ] Sistema de favoritos
- [ ] Compartilhamento social
- [ ] Modo offline (PWA)
- [ ] Múltiplos idiomas
- [ ] Acessibilidade aprimorada (screen readers)

### Melhorias Técnicas
- [ ] Implementação de testes automatizados
- [ ] Otimização de bundle size
- [ ] Lazy loading avançado
- [ ] Cache strategies
- [ ] Analytics integration

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e culturais, promovendo a preservação da história de Uberlândia.

## 👥 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Contato

Para dúvidas sobre o projeto ou sugestões de melhorias, entre em contato através dos canais oficiais da Secretaria de Cultura e Turismo de Uberlândia.

---

**Desenvolvido com ❤️ para preservar a história e cultura de Uberlândia**
