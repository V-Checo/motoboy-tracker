# MotoTracker 🏍️

Controle financeiro para motoboys do iFood. Registre seus KMs, ganhos e gastos por dia, e acompanhe tudo no dashboard.

## Tecnologias

- **React 18** + **Vite**
- **Tailwind CSS** (tema claro/escuro)
- **Recharts** (gráficos)
- **Lucide React** (ícones)
- **localStorage** (dados salvos no navegador)

## Como rodar

### 1. Pré-requisitos
Você precisa ter o [Node.js](https://nodejs.org) instalado (versão 18 ou superior).

Verifique com:
```bash
node -v
npm -v
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Iniciar em modo desenvolvimento
```bash
npm run dev
```

Acesse: [http://localhost:5173](http://localhost:5173)

### 4. Gerar build para produção
```bash
npm run build
```

Os arquivos prontos ficam na pasta `dist/`.

## Estrutura do projeto

```
motoboy-tracker/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Cabeçalho + botão de tema
│   │   ├── NavTabs.jsx      # Navegação entre abas
│   │   └── MetricCard.jsx   # Card de métrica reutilizável
│   ├── hooks/
│   │   ├── useRegistros.js  # Gerencia dados (CRUD + localStorage)
│   │   └── useTheme.js      # Controla tema claro/escuro
│   ├── pages/
│   │   ├── Registro.jsx     # Formulário de registro diário
│   │   ├── Dashboard.jsx    # Gráficos e métricas
│   │   └── Historico.jsx    # Lista de todos os registros
│   ├── utils/
│   │   └── format.js        # Funções de formatação (moeda, data)
│   ├── App.jsx              # Componente raiz
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind base
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Funcionalidades

- **Registrar dia**: data, KMs, ganho, gasolina e manutenção
- **Dashboard**: métricas de ganho, gasto, lucro e KMs — com gráficos de barras e linha — filtro de 7, 15 ou 30 dias
- **Histórico**: todos os registros com opção de excluir
- **Tema claro/escuro**: alterna automaticamente ou pelo botão
- **Responsivo**: funciona bem no celular e no desktop
- **Dados persistidos**: ficam salvos no navegador via localStorage

## Deploy gratuito (Vercel)

1. Suba o projeto no GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Clique em Deploy — pronto!
