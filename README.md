<p align="center">
  <img width="100%" src="assets/hero.svg" alt="Giovanny Lino, Desenvolvedor de Software e DevOps. Eu construo a ponte entre código e infraestrutura." />
</p>

<p align="center">
  <a href="https://giovannylino.vercel.app/"><img height="42" src="assets/btn-portfolio.svg" alt="Portfólio" /></a>
  <a href="https://www.linkedin.com/in/giovanny-lino"><img height="42" src="assets/btn-linkedin.svg" alt="LinkedIn" /></a>
  <a href="mailto:giovannylino9@gmail.com"><img height="42" src="assets/btn-email.svg" alt="E-mail: giovannylino9@gmail.com" /></a>
  <a href="https://giovannylino.vercel.app/Giovanny_Lino_CV_PT.pdf"><img height="42" src="assets/btn-cv.svg" alt="Currículo em PDF" /></a>
</p>

## Sobre mim

Sou desenvolvedor de software e estudante de **Ciência da Computação na USCS** (2024–2028), em São Paulo. Programo em **Python, TypeScript/JavaScript, Node.js, Java e SQL**, e trabalho com automação de infraestrutura, observabilidade e agentes de IA.

Passei o último ano na **Logicalis**, automatizando redes e sustentando ambientes de operadoras de telecomunicações.

**Estou aberto a oportunidades** como Desenvolvedor/Engenheiro de Software ou DevOps.

## Projetos

<p align="center">
  <a href="https://github.com/GiovannyLino/radio_system"><img width="410" src="assets/card-radar.svg" alt="Radar de Sorteios: monitora 10 rádios ao vivo, detecta sorteios no áudio com o Gemini e avisa por push. React, Supabase, pg_cron e Gemini." /></a>
  <a href="https://github.com/GiovannyLino/Portfolio"><img width="410" src="assets/card-gio.svg" alt="Gio.AI: agente de IA do meu portfólio, com tool calling e respostas em streaming. TypeScript, Node.js e Gemini." /></a>
  <a href="https://github.com/GiovannyLino/minions"><img width="410" src="assets/card-minions.svg" alt="Minions: cinco agentes de IA sobre uma base RAG com permissões no backend e citação das fontes. Next.js, Postgres com pgvector e Ollama." /></a>
  <a href="https://github.com/GiovannyLino/TelcoForje"><img width="410" src="assets/card-telco.svg" alt="TelcoForge: workspace de pré-vendas com gestão de conhecimento, agendamento de laboratórios e discovery notes. React 19, TypeScript e Supabase." /></a>
</p>

**Para testar agora:** [Radar de Sorteios](https://radar-sorteios.vercel.app/) · [Gio.AI, no meu portfólio](https://giovannylino.vercel.app/) · [Know Your Fan](https://furia-know-your-fan-lyart.vercel.app)

<details>
<summary><b>Mais projetos</b></summary>
<br/>

| Projeto | O que é | Stack |
|---|---|---|
| PoC-in-a-Box (interno) | Plataforma que cria ambientes de *Proof of Concept* com jobs assíncronos e topologias orquestradas | Node.js, BullMQ, Containerlab, Ansible, Podman |
| Dashboard em AWS Aurora (interno) | Migração de uma base operacional em Excel para PostgreSQL gerenciado, com acesso por VPN | Aurora, Node.js, React, WireGuard |
| Gestão de Estoque v2.0 (extensão USCS) | Sistema para um cliente real, em equipe de 6 pessoas. Atuei no deploy e na migração do banco | Java, Spring Boot, React, Neon |
| [Banco vetorial local](https://github.com/GiovannyLino/LAB10_IA_06AN_Notebook) | Notebook em grupo sobre embeddings, busca semântica e recuperação para RAG | Python, HuggingFace, FastAPI |
| [Know Your Fan](https://github.com/GiovannyLino/FURIA-KnowYourFan) | Coleta e validação de dados de fãs para a FURIA | React, Vite, Tailwind |
| [Rick & Morty SPA](https://github.com/GiovannyLino/spa-rick-and-morty) | Teste técnico com scroll infinito, busca global e route guards | Angular, TypeScript |
| [Task Manager API](https://github.com/GiovannyLino/TaskMan) | API REST em camadas para usuários, projetos e tarefas, em equipe de 4 pessoas | Java 17, Spring Boot, MongoDB |

</details>

## Stack

| Área | Tecnologias |
|---|---|
| **Código** | <img src="https://skillicons.dev/icons?i=py,ts,js,nodejs,java,spring,react,angular,tailwind" alt="" /><br/>Python, TypeScript, JavaScript, Node.js, Java, Spring Boot, React, Angular, Tailwind |
| **Dados** | <img src="https://skillicons.dev/icons?i=postgres,mysql,mongodb,supabase" alt="" /><br/>PostgreSQL, MySQL, MongoDB, Oracle (PL/SQL), Supabase |
| **IA** | Agentes com tool calling, RAG, Gemini, Ollama, MCP, Claude Code, Codex |
| **Infraestrutura** | <img src="https://skillicons.dev/icons?i=linux,docker,kubernetes,ansible,terraform,aws,gcp,githubactions" alt="" /><br/>Linux, Docker, Podman, Kubernetes, Ansible, Terraform, NetBox, AWS, GCP, GitHub Actions |
| **Observabilidade** | <img src="https://skillicons.dev/icons?i=grafana,prometheus" alt="" /><br/>OpenTelemetry, Grafana, Prometheus, Splunk, ThousandEyes, Power BI |
| **Redes** | TCP/IP, DNS, roteamento e switching, Cisco, WireGuard, Containerlab, PNETLab |

## Experiência

### Service Provider Analyst, Logicalis
Set/2026 a Dez/2026

- Scripts e ferramentas em **Python** para automação operacional, integração via APIs REST e tratamento de dados
- Playbooks e roles **Ansible** reutilizáveis, com validações antes e depois de cada mudança
- Arquitetura de observabilidade com **OpenTelemetry**, enviando traces, métricas e logs para Grafana Tempo, Prometheus e Elastic
- Sustentação de ambientes de operadoras com **Splunk** e **ThousandEyes**: dashboards, alertas e análise de causa raiz

### Estagiário de Engenharia de Telecomunicações, Logicalis
Dez/2025 a Ago/2026

- Pipeline **NetBox + Ansible** com inventário dinâmico e cadastro automático no monitoramento, no lugar do cadastro manual
- Migração de um dashboard corporativo de Excel para **AWS Aurora PostgreSQL**, com camada de acesso a dados em Node.js
- Laboratórios virtuais (**PNETLab** e **Containerlab**) para validar automações antes da produção

O pipeline de rede, do inventário à observabilidade:

```mermaid
flowchart LR
    NB[("NetBox<br/>source of truth")]
    AN["Ansible<br/>playbooks, roles, Jinja2"]
    LAB["Lab virtual<br/>Containerlab, PNETLab"]
    PRD["Produção<br/>switches, roteadores"]
    MON["Monitoramento<br/>cadastro via API REST"]
    OBS["Observabilidade<br/>Splunk, ThousandEyes"]

    NB <-->|inventário dinâmico| AN
    AN -->|valida| LAB -->|aprovado| PRD --> OBS
    AN -->|módulo uri| MON --> OBS

    classDef code fill:#101735,stroke:#5CD6FF,stroke-width:2px,color:#EEF2FF
    classDef mid fill:#101735,stroke:#C58CFF,stroke-width:2px,color:#EEF2FF
    classDef infra fill:#101735,stroke:#FFB454,stroke-width:2px,color:#EEF2FF
    class NB,AN code
    class LAB,MON mid
    class PRD,OBS infra
```

## Como uso IA para desenvolver

Eu defino escopo e arquitetura, e o agente (Claude Code, Codex ou Gemini) acelera a implementação com terminal, testes e serviços via MCP. O TelcoForge saiu assim: [plano escrito](https://github.com/GiovannyLino/TelcoForje/blob/main/PLAN.md) antes do código, [decisões registradas](https://github.com/GiovannyLino/TelcoForje/blob/main/DECISIONS.md) no repositório e revisão humana antes de mexer em segurança ou publicar.

## Formação e certificações

- **Ciência da Computação**, USCS (2024–2028)
- **Técnico em Mecatrônica**, SENAI Armando de Arruda Pereira (2019–2021)
- **NetOps Automation Specialist (INAS)** e **Network Automation Associate (INAA)**, Iquall Networks (2026)
- **AWS Academy Graduate – Cloud Foundations**, Amazon Web Services (2026)
- **Black Belt AIOps**, Cisco (2026)
- **Idiomas:** português nativo, inglês avançado, espanhol intermediário, francês básico

## Atividade no GitHub

<p align="center">
  <img width="100%" src="https://raw.githubusercontent.com/GiovannyLino/GiovannyLino/output/stats.svg" alt="Linguagens mais usadas e últimos pushes nos meus repositórios públicos" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/GiovannyLino/GiovannyLino/output/snake.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/GiovannyLino/GiovannyLino/output/snake-light.svg" />
    <img src="https://raw.githubusercontent.com/GiovannyLino/GiovannyLino/output/snake.svg" alt="Cobrinha percorrendo meu gráfico de contribuições" />
  </picture>
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=GiovannyLino&style=flat&color=101735&label=visitas" alt="Visitas ao perfil" />
</p>
