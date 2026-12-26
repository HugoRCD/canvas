# GEMINI.md — Hackarandu EdTech (Frontend & Nuxt Content)

Este arquivo define o contexto estratégico, visual, técnico e de conteúdo para orientar o desenvolvimento (vibe coding) do frontend institucional e vitrine comercial da **Hackarandu**.

---

## 1. Identidade e Posicionamento da Marca
- **O que é:** A **Hackarandu** é uma EdTech / escola digital de formação prática (*hands-on*) em **Open Source e Software Livre** (spin-off da **Ambiente Livre Tecnologia**, com **22+ anos de mercado** e **+160 organizações** atendidas).
- **Slogan / Essência:** *Autonomia e soberania técnica para quem constrói infraestrutura crítica em Open Source.*
- **Prova Social Chave:** Case validado de **412 horas** em Engenharia de Dados Open Source no **TJRN** (~90% de conclusão), aceleração pelo **Hub GovTech Paraná** e ecossistema Mindhub / Distrito Curitiba.
- **Público-Alvo:** **Profissionais Sêniores de Tecnologia** (Engenheiros de Dados, Arquitetos de Software, SysAdmins, DevOps/SRE, Líderes Técnicos, Especialistas de IA/MLOps) e **Gestores de TI** (B2B e B2G/Setor Público).
- **Tom de Voz:** Direto, técnico, sóbrio, sem enrolação ou promessas de varejo ("7 dias grátis", "mude de vida"). Fala de igual para igual com quem já está em produção. *Menos PowerPoint, mais código aberto.*
- **Regra Editorial:** Sempre escrever **Open Source** e **Software Livre** com iniciais maiúsculas.

---

## 2. Direção Visual e UX (MasterClass + Conquer + Alura)
O site deve unir o melhor de três referências:
- **MasterClass (Estética Cinematográfica & Autoridade):**
  - *Dark mode* predominante (`#090D16` / `#0B1220` azul-marinho profundo alinhado à logo da coruja Hackarandu).
  - Tipografia forte e contrastada (ex.: *Inter* ou *Plus Jakarta Sans* para UI + *JetBrains Mono* para badges técnicos, códigos e stacks).
  - Cards grandes com gradientes sutis, bordas finas (`border-slate-800`) e foco visual nas tecnologias e instrutores.
- **Conquer (Conversão, Clareza Executiva & Aulas de Degustação):**
  - Seções claras de proposta de valor, ROI/autonomia para times, *preview* imediato da qualidade das aulas e botões de ação (CTA) objetivos.
  - Experiência de **"Degustação / Aulas de Demonstração"** sem atrito para o usuário sênior testar a didática antes de assinar.
- **Alura (Arquitetura Modular de Conteúdo & Trilhas):**
  - Organização clara em **Trilhas de Formação** → **Módulos** → **Aulas** → **Stack Tecnológica**.
  - Filtros por área (Dados, IA On-Premise, Cloud Native, Armazenamento Distribuído, Governança, ITSM/ECM) e status (`Disponível` vs. `Em Breve`).

---

## 3. Stack Técnica & Arquitetura Nuxt Content
- **Framework:** Nuxt 3 + **Nuxt Content** (v2/v3) para gestão modular de cursos, trilhas, aulas demo e planos em Markdown/YAML.
- **Estilização:** Tailwind CSS (mobile-first, tema dark nativo).
- **Ícones:** Lucide Icons (`lucide-vue-next`) + SVGs limpos das principais tecnologias Open Source.
- **Estratégia de Conteúdo (`content/`):**
  ```text
  content/
  ├── trilhas/          # Arquivos .md/.yml com visão geral de cada trilha (stack, carga horária, nível, status)
  │   ├── engenharia-de-dados.yml
  │   ├── ia-mlops-on-premise.yml
  │   ├── cloud-native-devsecops.yml
  │   └── ...
  ├── modulos/          # Descrição detalhada dos módulos de cada trilha
  ├── aulas-demo/       # Aulas gratuitas de degustação (vídeo embed, resumo técnico, código/repo)
  └── planos/           # Estrutura de precificação (B2C, B2B e B2G / Kit Inex)
  ```
- **Regra de Renderização:** Todo conteúdo de catálogo, ementa modular, aulas de degustação e tabela de preços deve ser lido dinamicamente do **Nuxt Content** (`queryContent()`), facilitando a adição de novas formações (meta de até 8 treinamentos/mês rumo a 100 formações até 2027).

---

## 4. Arquitetura de Páginas (Rotas)
1. **`/` (Home — Vitrine Cinematográfica):**
   - **Hero:** Logo Hackarandu, headline de autoridade, subheadline técnica, CTA primário (*Explorar Trilhas*) e CTA secundário (*Assistir Aula Demo*).
   - **Faixa de Prova Social & Ecossistema:** +22 anos, +160 organizações, Case TJRN 412h (~90% conclusão), + logos Open Source (Apache Spark, Kafka, Iceberg, Kubernetes, MLflow, MinIO, Keycloak, PostgreSQL).
   - **Trilhas em Destaque:** Grid visual estilo MasterClass/Alura separando cursos **Ativos** e **Em Breve** (com captura de leads para pré-lançamento).
   - **Seção de Degustação (Aulas Demo):** Player/modal integrado com 2 a 3 aulas práticas curtas para o dev sênior validar a profundidade técnica antes de comprar.
   - **Modelos de Assinatura & Precificação:** Resumo comparativo claro (B2C Individual, B2B Equipes, B2G / Setor Público com **Kit Inex** via Lei nº 14.133/2021).
   - **FAQ Executivo & Técnico.**
2. **`/trilhas` (Catálogo Completo):**
   - Busca e filtros por domínio técnico, tecnologia e status (`Disponível` / `Em Breve`).
3. **`/trilhas/[slug]` (Página Modular da Trilha):**
   - Visão geral, pré-requisitos sêniores, tecnologias abordadas, acordeão completo de **Módulos e Aulas**, indicação de **Aulas Demo liberadas** e card de matrícula/assinatura.
4. **`/degustacao` (Central de Aulas Demo):**
   - Vitrine de aulas abertas com vídeo, descrição do laboratório prático (*hands-on*) e link direto para a trilha completa.
5. **`/planos` (Precificação & Contratação):**
   - **B2C (Individual):** Compra unitária (*pay-per-course*) ou assinatura anual (cartão via PayPal / avaliação de Pix).
   - **B2B (Equipes):** Assinatura corporativa por assentos ou compra unitária de treinamentos.
   - **B2G (Setor Público):** Assinatura anual recorrente, pacotes/turmas e CTA direto para solicitar o **Kit Inex** (Inexigibilidade por Notório Saber / Dispensa — Lei nº 14.133/2021).

---

## 5. Catálogo Base de Trilhas (Open Source)
Ao criar seeds/exemplos no Nuxt Content, utilize as trilhas reais da Hackarandu:
1. **Engenharia de Dados em Escala:** Kafka, Flink, Spark, Trino, Ray, Hadoop, Iceberg, Polaris.
2. **Inteligência Artificial & MLOps On-Premise:** LLMs Open Source locais, MLflow, BentoML, OpenSearch, Solr, Apache Jena.
3. **Análise de Dados & BI Open Source:** Superset, Metabase, Grafana, Pentaho, ECharts, dbt, DuckDB, ClickHouse.
4. **Armazenamento Distribuído & Bancos de Dados:** Ceph, MinIO, Apache Ozone, Cassandra, Scylla, MongoDB, PostgreSQL.
5. **Governança, Catalogação e Qualidade de Dados:** OpenMetadata, Apache Atlas, Apache Ranger, Apache Calcite, LGPD e *data lineage*.
6. **Cloud Native, DevSecOps & Identidade:** Kubernetes, Rancher, OKD, Keycloak, Vaultwarden, OpenBao, OPA, Cilium, Istio, Harbor, Terraform/OpenTofu, Helm, GitLab.
7. **ECM, BPM, DXP & Operações Públicas:** Camunda, Flowable, Alfresco, Nuxeo, Liferay, Drupal, GLPI, SuiteCRM, LimeSurvey, Moodle.

---

## 6. Diretrizes de Código e Vibe Coding
- **Componentes pequenos e reutilizáveis:** `CourseCard.vue`, `ModuleAccordion.vue`, `DemoPlayerModal.vue`, `PricingCard.vue`, `TechStackBadge.vue`.
- **Conversão para Trilhas "Em Breve":** Em vez de apenas desabilitar o botão, exiba um modal ou formulário rápido de *Avise-me / Priorizar esta trilha* (estratégia de validação de demanda).
- **Performance & SEO:** Utilize `useSeoMeta()` em todas as páginas dinâmicas de trilhas e aulas demo.
- **Idioma:** Todo o conteúdo visível ao usuário deve estar em **Português do Brasil (pt-BR)**, mantendo nomes técnicos/ferramentas no original.
- **Restrições:** Não inventar métricas falsas de alunos ou faturamento além dos fatos comprovados (+22 anos, +160 organizações, 412h no TJRN com ~90% de conclusão, 3 cursos à venda + 7 em pré-lançamento, meta de 100 formações até 2027).