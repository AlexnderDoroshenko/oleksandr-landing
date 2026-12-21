import type { Language } from '../types/post'

export type Certificate = {
  id: string
  issuer: string
  title: Record<Language, string>
  date: string | null
  expires?: string
  category: 'qa' | 'ai' | 'python' | 'security' | 'engineering' | 'community'
  verificationUrl?: string
  description?: Record<Language, string>
  preview?: { viewBox: string; width: number; height: number }
  kind: 'participation' | 'course' | 'path' | 'certification' | 'badge' | 'attendance'
  format: 'pdf' | 'png'
}

export const certificates: Certificate[] = [
  {
    id: 'a4q-testing-summit-2024',
    issuer: 'A4Q – Alliance for Qualification',
    title: { en: 'A4Q Testing Summit 2024', uk: 'A4Q Testing Summit 2024' },
    date: '2024-09-09',
    category: 'community',
    kind: 'attendance',
    format: 'png',
    preview: { viewBox: '20 195 1110 980', width: 2580, height: 1324 },
    verificationUrl: 'https://app.skillsclub.com/credential/71897-ac96eb5c4ef891d2759982c118fc66a5f02afd6a7c50770d06818efa9f75199d',
    description: {
      uk: 'Бейдж учасника конференції з тестування програмного забезпечення A4Q Testing Summit 2024.',
      en: 'Attendance badge for the A4Q Testing Summit 2024 software testing conference.',
    },
  },
  {
    id: 'claude-certified-developer-foundations',
    issuer: 'Anthropic',
    title: { en: 'Claude Certified Developer – Foundations', uk: 'Claude Certified Developer – Foundations' },
    date: '2026-12-06',
    expires: '2027-12-06',
    category: 'ai',
    kind: 'certification',
    format: 'pdf',
    verificationUrl: 'https://www.credly.com/badges/c29f1afa-45a9-4a1f-be38-9abeda576f00',
  },
  {
    id: 'google-cloud-bigquery',
    preview: { viewBox: '104 451 680 455', width: 2464, height: 1638 },
    issuer: 'Google Cloud',
    title: { en: 'Derive Insights from BigQuery Data', uk: 'Аналіз даних у BigQuery' },
    date: '2026-12-15',
    category: 'python',
    kind: 'badge',
    format: 'png',
    verificationUrl: 'https://www.credly.com/badges/75d6ed73-60f9-45db-901d-ad4e4b0f76cb',
    description: {
      uk: 'Бейдж за виконання практичного завдання: SQL-запити, завантаження даних у BigQuery, виправлення синтаксичних помилок і звіти в Looker Studio.',
      en: 'Skill badge earned through a hands-on challenge lab: SQL queries, loading data into BigQuery, troubleshooting syntax errors, and reporting in Looker Studio.',
    },
  },
  {
    id: 'quantum-fundamentals',
    issuer: 'Q-CTRL · Black Opal',
    title: { en: 'Quantum Fundamentals', uk: 'Основи квантових обчислень' },
    date: '2025-12-02',
    category: 'engineering',
    kind: 'course',
    format: 'png',
    verificationUrl: 'https://black.q-ctrl.com/certificate/af2eefd2-f673-496a-8828-c64b95007438',
    description: {
      uk: 'Вступний курс: суперпозиція, кубіти, вимірювання, квантові схеми, заплутаність, шум, керування та програмування квантових комп’ютерів.',
      en: 'Introductory course covering superposition, qubits, measurement, quantum circuits, entanglement, noise, control, and quantum programming.',
    },
  },
  {
    "id": "team-challenge",
    "issuer": "Team Challenge",
    "title": {
      "en": "Team Lead QA · Online store",
      "uk": "Team Lead QA · Online store"
    },
    "date": "2026-12-16",
    "category": "qa",
    "kind": "participation",
    "format": "pdf"
  },
  {
    "id": "anthropic-mcp",
    "issuer": "Anthropic",
    "title": {
      "en": "Introduction to Model Context Protocol",
      "uk": "Вступ до Model Context Protocol"
    },
    "date": null,
    "category": "ai",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "anthropic-claude-code",
    "issuer": "Anthropic",
    "title": {
      "en": "Claude Code in Action",
      "uk": "Claude Code на практиці"
    },
    "date": null,
    "category": "ai",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "anthropic-api",
    "issuer": "Anthropic",
    "title": {
      "en": "Claude with the Anthropic API",
      "uk": "Claude та Anthropic API"
    },
    "date": null,
    "category": "ai",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "anthropic-agent-skills",
    "issuer": "Anthropic",
    "title": {
      "en": "Introduction to agent skills",
      "uk": "Вступ до навичок агентів"
    },
    "date": null,
    "category": "ai",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "github-copilot",
    preview: { viewBox: '16 42 604 337', width: 636, height: 900 },
    "issuer": "Capgemini University",
    "title": {
      "en": "GitHub Copilot Fundamentals: AI Paired Programming",
      "uk": "Основи GitHub Copilot: парне програмування з AI"
    },
    "date": "2024-06-20",
    "category": "ai",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "java-qa-automation",
    "issuer": "Hillel IT School",
    "title": {
      "en": "Java for QA Automation",
      "uk": "Java для автоматизації тестування"
    },
    "date": "2020",
    "category": "qa",
    "kind": "course",
    "format": "png"
  },
  {
    "id": "python-data-analysis",
    "issuer": "Dataquest",
    "title": {
      "en": "Python Basics for Data Analysis",
      "uk": "Основи Python для аналізу даних"
    },
    "date": "2021-04-26",
    "category": "python",
    "kind": "path",
    "format": "pdf"
  },
  {
    "id": "python-intermediate",
    "issuer": "Dataquest",
    "title": {
      "en": "Python for Data Science: Intermediate",
      "uk": "Python для Data Science: середній рівень"
    },
    "date": "2021-04-26",
    "category": "python",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "software-testing",
    "issuer": "Prometheus · Lviv IT School",
    "title": {
      "en": "Software Testing Fundamentals",
      "uk": "Основи тестування програмного забезпечення"
    },
    "date": "2017-05-11",
    "category": "qa",
    "kind": "course",
    "format": "pdf"
  },
  {
    "id": "information-security",
    "issuer": "Prometheus",
    "title": {
      "en": "Information Security Fundamentals",
      "uk": "Основи інформаційної безпеки"
    },
    "date": "2017-04-29",
    "category": "security",
    "kind": "course",
    "format": "pdf"
  }
]
