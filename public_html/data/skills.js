/**
 * Skill data — by discipline, the way the resume organises them.
 * Each entry has shipped in at least one real project or internship.
 */
window.DI_SKILLS = [
  {
    id: 'python',
    label: 'PYTHON',
    group: 'LANGUAGE',
    desc: 'Primary backend language. APIs, scripting, automation, ML pipelines.',
    children: [
      { id: 'flask',   label: 'Flask',    desc: 'Lightweight HTTP services and rapid API prototyping.' },
      { id: 'fastapi', label: 'FastAPI',  desc: 'Typed, async-first APIs with automatic OpenAPI.' },
      { id: 'ml',      label: 'ML',       desc: 'scikit-learn, classical models, classification & regression.' },
      { id: 'auto',    label: 'Automation', desc: 'Scripts that replace manual, repetitive operator work.' }
    ]
  },
  {
    id: 'javascript',
    label: 'JAVASCRIPT',
    group: 'LANGUAGE',
    desc: 'The connective tissue of the front-end and a growing backend surface.',
    children: [
      { id: 'react',  label: 'React',  desc: 'Component-driven UIs for full-stack systems.' },
      { id: 'node',   label: 'Node',   desc: 'Express APIs, real-time gateways, tooling.' },
      { id: 'express',label: 'Express',desc: 'Lightweight HTTP layer with MySQL backends.' }
    ]
  },
  {
    id: 'database',
    label: 'DATABASE',
    group: 'STORAGE',
    desc: 'Relational and document stores, depending on the shape of the data.',
    children: [
      { id: 'mysql',    label: 'MySQL',      desc: 'Workhorse relational store, OLTP workloads.' },
      { id: 'postgres', label: 'PostgreSQL', desc: 'Advanced relational — JSON, full-text, windowing.' },
      { id: 'mongo',    label: 'MongoDB',    desc: 'Document store for flexible schemas; optimised queries and RBAC patterns.' }
    ]
  },
  {
    id: 'devops',
    label: 'DEVOPS',
    group: 'OPERATIONS',
    desc: 'Pipelines, containers, infrastructure-as-code, observability.',
    children: [
      { id: 'docker',  label: 'Docker',       desc: 'Reproducible images and isolated services.' },
      { id: 'k8s',     label: 'Kubernetes',   desc: 'Container orchestration — deploys, services, config maps.' },
      { id: 'jenkins', label: 'Jenkins',      desc: 'CI/CD orchestration and gated deployments.' },
      { id: 'gha',     label: 'GitHub Actions', desc: 'Repo-native CI/CD for app and infra pipelines.' },
      { id: 'tf',      label: 'Terraform',    desc: 'Declarative infrastructure provisioning.' },
      { id: 'ans',     label: 'Ansible',      desc: 'Configuration management and idempotent playbooks.' },
      { id: 'aws',     label: 'AWS',          desc: 'EC2, S3, RDS, IAM — pragmatic, cost-aware deployments.' }
    ]
  },
  {
    id: 'observability',
    label: 'OBSERVABILITY',
    group: 'OPERATIONS',
    desc: 'What the system tells you when you are not watching.',
    children: [
      { id: 'prom',  label: 'Prometheus', desc: 'Metrics scraping, recording rules, alerting.' },
      { id: 'graf',  label: 'Grafana',    desc: 'Operational dashboards and SLO visualisations.' }
    ]
  },
  {
    id: 'support',
    label: 'IMPLEMENTATION & SUPPORT',
    group: 'OPERATIONS',
    desc: 'Where application code meets a real user on a Tuesday afternoon.',
    children: [
      { id: 'deploy',  label: 'Deployment',     desc: 'Software deployment, configuration, environment bring-up.' },
      { id: 'triage',  label: 'Troubleshooting', desc: 'Issue diagnosis across frontend, backend, and infra layers.' },
      { id: 'docs',    label: 'Documentation',  desc: 'Runbooks, READMEs, and operator hand-offs.' }
    ]
  },
  {
    id: 'infra',
    label: 'OS & NETWORKING',
    group: 'OPERATIONS',
    desc: 'The substrate that the application runs on.',
    children: [
      { id: 'linux', label: 'Linux',        desc: 'Daily-driver OS — services, processes, networking, shell.' },
      { id: 'bash',  label: 'Bash / Shell', desc: 'Operator scripting, log triage, automation glue.' },
      { id: 'tcp',   label: 'TCP/IP · DNS · HTTP', desc: 'Connectivity troubleshooting, ports, client-server.' }
    ]
  },
  {
    id: 'tools',
    label: 'TOOLING',
    group: 'OPERATIONS',
    desc: 'The supporting cast: build tools, editors, and security primitives.',
    children: [
      { id: 'git', label: 'Git',          desc: 'Branching models, history hygiene, code review discipline.' },
      { id: 'jwt', label: 'JWT',          desc: 'Token-based auth for stateless services.' },
      { id: 'php', label: 'PHP',          desc: 'Shared-hosting compatible server-side rendering and form handling.' }
    ]
  }
];