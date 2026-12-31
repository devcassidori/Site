<div align="center">

<img src="assets/logo.png" width="96" alt="Logo LC" />

# Lucas Cassidori: portfólio

**Desenvolvimento de software, sites e agentes de IA**

Site pessoal em português e inglês, com cabeça holográfica em 3D, projetos no ar e pedido de orçamento pelo WhatsApp.

### 🔗 [devcassidori.github.io/Site](https://devcassidori.github.io/Site/)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-online-00e5ff?style=for-the-badge&logo=github&logoColor=white)](https://devcassidori.github.io/Site/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-lucascassidori-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucascassidori/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)

</div>

---

## 📸 Preview

<p align="center">
  <img src="docs/screenshots/01-hero-desktop.jpg" alt="Abertura com a cabeça holográfica no desktop" width="100%" />
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/11-projetos-desktop.jpg" alt="Seção de projetos" /><p align="center"><sub><b>Projetos</b>: 4 por página, em janelas navegáveis</sub></p></td>
    <td width="50%"><img src="docs/screenshots/12-servicos-desktop.jpg" alt="Seção de serviços" /><p align="center"><sub><b>Serviços</b>: cada um leva ao pedido já preenchido</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/02-sobre-desktop.jpg" alt="Seção Sobre" /><p align="center"><sub><b>Sobre</b>: quadro holográfico e terminal</sub></p></td>
    <td width="50%"><img src="docs/screenshots/03-experiencia-desktop.jpg" alt="Linha do tempo de experiência" /><p align="center"><sub><b>Experiência</b>: linha do tempo que acompanha a rolagem</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/04-formacao-desktop.jpg" alt="Formação acadêmica" /><p align="center"><sub><b>Formação</b>: cursos que abrem com os assuntos</sub></p></td>
    <td width="50%"><img src="docs/screenshots/05-skills-desktop.jpg" alt="Esfera 3D de tecnologias" /><p align="center"><sub><b>Tecnologias</b>: esfera 3D que gira ao arrastar</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/06-certificados-desktop.jpg" alt="Certificados" /><p align="center"><sub><b>Certificados</b>: com link de verificação</sub></p></td>
    <td width="50%"><img src="docs/screenshots/07-contato-desktop.jpg" alt="Seção de contato" /><p align="center"><sub><b>Contato</b>: mensagem pronta para o WhatsApp ou e-mail</sub></p></td>
  </tr>
</table>

<p align="center"><b>Mobile</b></p>
<p align="center">
  <img src="docs/screenshots/08-hero-mobile.jpg" alt="Hero no celular" width="30%" />
  &nbsp;
  <img src="docs/screenshots/09-experiencia-mobile.jpg" alt="Timeline no celular" width="30%" />
  &nbsp;
  <img src="docs/screenshots/10-menu-mobile.jpg" alt="Menu mobile aberto" width="30%" />
</p>

---

## ✨ Destaques

- **Cabeça holográfica** (Three.js) que se mexe, olha em volta e pisca sozinha. O formato fica em `js/head-data.js`, um arquivo de cerca de 33 KB, sem modelo 3D externo.
- **Fundo 3D** com piso quadriculado, partículas e prédios em linhas. Desenha menos quadros depois da abertura e baixa a resolução se o aparelho não der conta.
- **Pedido de orçamento** que monta a mensagem para WhatsApp ou e-mail. Os botões de serviço já escolhem o tipo de projeto.
- **Botão flutuante de WhatsApp** com efeito glitch, escondido quando o formulário está na tela.
- **Projetos** com 4 por página, ordenação e várias telas de cada site.
- **Experiência, formação e certificados** mostram os 3 mais recentes, com botão "Ver mais".
- **Português e inglês**, com troca que mantém a posição na página.
- **SEO**: dados estruturados, imagem de compartilhamento, `sitemap.xml` e versões por idioma.
- **Responsivo**, testado em 14 tamanhos de tela, de 320 a 2560 px, inclusive celular deitado.
- **Acessibilidade**: respeita `prefers-reduced-motion`, foco visível, menu controlável pelo teclado e `aria-*` nos componentes que abrem e fecham.

## 🧭 Seções

| Seção | Conteúdo |
|---|---|
| **Abertura** | Boas-vindas, resumo, pedido de orçamento e projetos |
| **Projetos** | Sites publicados, com telas e link |
| **Serviços** | O que é oferecido e como funciona o trabalho, passo a passo |
| **Sobre** | Apresentação, terminal, hobbies e idiomas |
| **Experiência** | Linha do tempo profissional |
| **Formação** | Pós-graduações, MBAs e graduação |
| **Tecnologias** | Esfera 3D e grupos de ferramentas |
| **Certificados** | Lista com link para a credencial |
| **Perguntas** | Dúvidas comuns de quem vai contratar |
| **Contato** | Formulário de pedido e outros canais |

## 🎨 Design system

Azul-petróleo com ciano como cor de ação. Todos os tokens ficam em [`css/tokens.css`](css/tokens.css).

| Token | Valor | Uso |
|---|---|---|
| `--c-void` | `#08141b` | fundo da abertura e da cena 3D |
| `--c-abyss` | `#0b1a23` | fundo da página |
| `--c-panel` | `#11262f` | superfícies |
| `--c-cyan` | `#4fd8ea` | ações, links e foco |
| `--c-aqua` | `#5fe0b0` | disponibilidade e detalhes |
| `--c-violet` | `#b9a5ff` | terminal e glitch |

- **Tipografia**: [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) (títulos), [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) (texto) e [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (código), em escala fluida com `clamp()`.
- **Movimento**: durações e curvas em tokens, desligadas com `prefers-reduced-motion`.

## 🛠️ Tecnologias

| Biblioteca | Para quê |
|---|---|
| [Three.js](https://threejs.org/) `0.160` | Cabeça holográfica e fundo 3D, com shaders próprios |
| [GSAP](https://gsap.com/) `3.12` + ScrollTrigger | Abertura, entradas em 3D, linha do tempo e profundidade na rolagem |
| [Lenis](https://lenis.darkroom.engineering/) `1.1` | Rolagem suave |

Sem build e sem `npm install`: é HTML, CSS e JavaScript puros, com as bibliotecas carregadas por CDN.

## 📁 Estrutura

```
.
├── index.html             # marcação da página e SEO
├── sitemap.xml
├── css/
│   ├── tokens.css         # design system (cores, tipografia, espaçamento, movimento)
│   └── styles.css         # componentes e layout responsivo
├── js/
│   ├── i18n.js            # idioma, textos fixos em inglês e transição entre seções
│   ├── main.js            # renderização do conteúdo, animações e interações
│   ├── scene.js           # fundo 3D
│   ├── head.js            # cabeça holográfica
│   └── head-data.js       # formato da cabeça (gerado, não edite à mão)
├── data/
│   ├── profile.js         # conteúdo em português: edite aqui
│   └── profile.en.js      # tradução para o inglês
├── tools/
│   └── build-head.mjs     # gera js/head-data.js
├── assets/                # ilustração, favicons, currículos, og.jpg e telas dos projetos
├── docs/screenshots/      # imagens deste README
└── server.js              # servidor local de desenvolvimento (Node, sem dependências)
```

## 🚀 Rodando localmente

Precisa só do [Node.js](https://nodejs.org/) (qualquer versão recente):

```bash
git clone https://github.com/devcassidori/Site.git
cd Site
node server.js
```

Abra **http://localhost:5173**.

> O 3D usa ES modules, que os navegadores bloqueiam ao abrir o `index.html` direto do disco (`file://`). Por isso o servidor local é necessário. Qualquer servidor estático funciona (ex.: `npx serve`, extensão Live Server do VS Code).

## ✏️ Editando o conteúdo

O conteúdo está em [`data/profile.js`](data/profile.js). A tradução fica em [`data/profile.en.js`](data/profile.en.js) e segue **a mesma ordem dos itens**: ao incluir, remover ou mover algo em um arquivo, faça o mesmo no outro.

| Chave | Onde aparece |
|---|---|
| `headline`, `role`, `location` | Abertura e terminal |
| `services`, `process`, `faq` | Serviços, etapas do trabalho e perguntas |
| `projects` | Projetos (`slug` é a pasta em `assets/projetos/`) |
| `about`, `offCode`, `languages` | Sobre |
| `experience` | Linha do tempo (`highlight` cria o destaque de projeto) |
| `education` | Formação (`points` são os tópicos de cada curso) |
| `skillGroups`, `sphereSkills` | Grupos de tecnologias e esfera 3D |
| `certificates` | Certificados (`url` é o link da credencial) |
| `links` | Contato, menu e currículo |

O título da abertura fica no `index.html` (português) e em `js/i18n.js` (inglês). Cada tela de projeto tem duas versões: `01.webp` e `01-640.webp`, esta com 640 px de largura para celulares.

Para mudar o rosto da cabeça holográfica, edite `tools/build-head.mjs` e rode `node tools/build-head.mjs`.

## 🌐 Publicação (GitHub Pages)

O site é publicado direto da branch `main`:

1. **Settings → Pages**
2. **Source**: *Deploy from a branch*
3. **Branch**: `main` · pasta `/ (root)` → **Save**

Em 1 a 2 minutos ele fica disponível em **https://devcassidori.github.io/Site/**. A cada `git push` na `main`, o Pages publica a nova versão automaticamente.

## 📬 Contato

- LinkedIn: [in/lucascassidori](https://www.linkedin.com/in/lucascassidori/)
- GitHub: [@devcassidori](https://github.com/devcassidori)
- E-mail: [devcassidori@gmail.com](mailto:devcassidori@gmail.com)

---

<p align="center"><sub>Feito com café e código ☕</sub></p>
