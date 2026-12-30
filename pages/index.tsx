import Head from 'next/head'
import Link from 'next/link'
import LanguageSelector from '../components/LanguageSelector'
import ResumeDownload from '../components/ResumeDownload'
import MobileNavigation from '../components/MobileNavigation'
import { useLanguage } from '../hooks/useLanguage'
import { getAllPostMetas } from '../lib/posts'
import type { PostMeta } from '../lib/posts'
import { SeasonalFooterDecor, SeasonalHat } from '../components/SeasonalDecorations'

const profile = {
  en: {
    metaTitle: 'Oleksandr Doroshenko | Senior AQA Engineer',
    metaDescription: 'Senior AQA / SDET focused on reliable releases, maintainable automation, and faster feedback loops.',
    nav: ['Experience', 'Expertise', 'Projects', 'Knowledge Base', 'Blog', 'Contact'],
    eyebrow: 'Senior AQA Engineer · Automation Team Lead',
    headline: 'I build quality systems that help teams ship with confidence.',
    intro: 'Over 6 years in software quality — from hands-on automation and CI/CD to quality strategy, mentoring, and technical leadership.',
    availability: 'Based in Ukraine · Open to remote collaboration',
    primaryCta: 'Let’s talk', secondaryCta: 'View experience',
    proof: [['6+', 'years in QA'], ['3', 'product & service companies'], ['End-to-end', 'quality ownership']],
    experienceTitle: 'Experience built across products and platforms',
    experienceIntro: 'I connect engineering detail with delivery goals: practical automation, clear quality signals, and workflows teams can trust.',
    jobs: [
      { company: 'Capgemini', role: 'AQA Engineer', detail: 'Maintained and scaled automated coverage for complex global products. Supported delivery by onboarding engineers, mentoring team members, and running technical interviews.' },
      { company: 'Nayax Retail', role: 'Automation Team Lead / AQA Engineer', detail: 'Built and expanded maintainable web and API automation frameworks with Playwright and Python. Improved CI/CD flows to shorten regression feedback loops and keep retail technology stable.' },
      { company: 'UPITec', role: 'QA Automation Engineer', detail: 'Helped establish testing processes from the ground up and grew maintainable automated coverage.' },
    ],
    expertiseTitle: 'What I bring to a team',
    expertise: [
      { number: '01', title: 'Automation engineering', detail: 'Playwright, TypeScript, Python, Pytest, Selenium, Behave, REST API testing, and framework design that stays maintainable as products grow.' },
      { number: '02', title: 'Delivery & observability', detail: 'GitLab CI, Jenkins, Docker, GCP, Datadog, and JMeter — from fast feedback loops to practical performance insight.' },
      { number: '03', title: 'Quality leadership', detail: 'Test strategy, team workflows, mentoring, technical interviews, and quality signals that help stakeholders make clear decisions.' },
      { number: '04', title: 'Security-minded testing', detail: 'Master’s studies in cybersecurity help me bring risk analysis and vulnerability thinking into everyday QA workflows.' },
    ],
    projectsTitle: 'Building beyond the test suite', projectsIntro: 'Selected work where automation, developer experience, and product thinking meet.',
    knowledgeTitle: 'A working knowledge base for quality engineers', knowledgeIntro: 'Structured questions, explanations, examples, and practical exercises — from testing fundamentals to automation, cloud, security, and LLM systems.', knowledgeCta: 'Explore the Knowledge Base',
    blogTitle: 'Notes from the workbench', blogIntro: 'Practical ideas about quality engineering, automation, security, and the systems behind reliable delivery.', blogCta: 'View all notes', blogEmpty: 'The first article is being prepared.',
    projects: [
      { name: 'NiceDice', label: 'Volunteer product', detail: 'A collaborative platform where I contribute automation strategy, quality practices, and engineering confidence.' },
      { name: 'QualityForge', label: 'AI-assisted QA platform', detail: 'An evolving quality engineering workspace for structured requirements, test design, and automation workflows.' },
      { name: 'AI × SDD', label: 'Engineering practice', detail: 'Exploring specification-driven development and practical ways to use AI without losing precision or ownership.' },
    ],
    contactEyebrow: 'Have a complex quality challenge?', contactTitle: 'Looking for a Senior AQA / SDET who can jump in, write reliable code, and speed up your deployment feedback loops? Let’s make the path to production clearer.',
    contactText: 'I help teams reduce feedback loops and deliver with more confidence through reliable automation and practical quality systems.',
    email: 'Email me', linkedin: 'LinkedIn', github: 'GitHub', blog: 'Read the blog',
    footer: 'Designed around quality, clarity, and useful outcomes.',
  },
  uk: {
    metaTitle: 'Олександр Дорошенко | Senior AQA Engineer',
    metaDescription: 'Senior AQA / SDET з фокусом на стабільні релізи, підтримувану автоматизацію та швидкий зворотний зв’язок.',
    nav: ['Досвід', 'Експертиза', 'Проєкти', 'База знань', 'Блог', 'Контакти'],
    eyebrow: 'Senior AQA Engineer · Automation Team Lead',
    headline: 'Будую системи якості, з якими команди впевнено випускають продукт.',
    intro: 'Понад 6 років у якості програмного забезпечення — від автоматизації та CI/CD до стратегії якості, менторства й технічного лідерства.',
    availability: 'Україна · Відкритий до віддаленої співпраці',
    primaryCta: 'Обговорімо співпрацю', secondaryCta: 'Переглянути досвід',
    proof: [['6+', 'років у QA'], ['3', 'продуктові та сервісні компанії'], ['End-to-end', 'відповідальність за якість']],
    experienceTitle: 'Досвід, сформований на продуктах і платформах',
    experienceIntro: 'Поєдную інженерні деталі з цілями доставки: практична автоматизація, чіткі сигнали якості й процеси, яким команда може довіряти.',
    jobs: [
      { company: 'Capgemini', role: 'AQA Engineer', detail: 'Підтримував і масштабував автоматизоване покриття для складних глобальних продуктів. Підтримував доставку команди через onboarding інженерів, менторство та проведення технічних співбесід.' },
      { company: 'Nayax Retail', role: 'Automation Team Lead / AQA Engineer', detail: 'Розбудовував і розширював підтримувані web- та API-фреймворки автоматизації з Playwright і Python. Оптимізував CI/CD-процеси, щоб скоротити цикли регресійного зворотного зв’язку та зберегти стабільність retail-технологій.' },
      { company: 'UPITec', role: 'QA Automation Engineer', detail: 'Допомагав будувати процеси тестування з нуля та розвивати підтримуване автоматизоване покриття.' },
    ],
    expertiseTitle: 'Що я додаю команді',
    expertise: [
      { number: '01', title: 'Інженерія автоматизації', detail: 'Playwright, TypeScript, Python, Pytest, Selenium, Behave, тестування REST API та дизайн фреймворків, які залишаються підтримуваними з ростом продукту.' },
      { number: '02', title: 'Доставка та спостережуваність', detail: 'GitLab CI, Jenkins, Docker, GCP, Datadog і JMeter — від швидких циклів зворотного зв’язку до практичного розуміння продуктивності.' },
      { number: '03', title: 'Лідерство в якості', detail: 'Тестова стратегія, робочі процеси команди, менторство, технічні співбесіди та сигнали якості, які допомагають стейкхолдерам ухвалювати чіткі рішення.' },
      { number: '04', title: 'Безпека в тестуванні', detail: 'Магістратура з кібербезпеки допомагає мені переносити аналіз ризиків і мислення про вразливості у повсякденні QA workflow.' },
    ],
    projectsTitle: 'За межами тестового набору', projectsIntro: 'Вибрані напрями, де зустрічаються автоматизація, developer experience і продуктове мислення.',
    knowledgeTitle: 'Практична база знань для інженерів з якості', knowledgeIntro: 'Структуровані питання, пояснення, приклади та вправи — від основ тестування до автоматизації, cloud, security та LLM-систем.', knowledgeCta: 'Перейти до Бази знань',
    blogTitle: 'Нотатки з практики', blogIntro: 'Практичні ідеї про інженерію якості, автоматизацію, безпеку та системи надійної доставки.', blogCta: 'Усі нотатки', blogEmpty: 'Перша стаття готується.',
    projects: [
      { name: 'NiceDice', label: 'Волонтерський продукт', detail: 'Спільна платформа, де я розвиваю стратегію автоматизації, практики якості та впевненість у інженерії.' },
      { name: 'QualityForge', label: 'AI-assisted QA platform', detail: 'Середовище для структурованих вимог, тест-дизайну й автоматизаційних workflow, що постійно розвивається.' },
      { name: 'AI × SDD', label: 'Інженерна практика', detail: 'Досліджую specification-driven development і практичне використання AI без втрати точності та відповідальності.' },
    ],
    contactEyebrow: 'Є складний виклик у якості?', contactTitle: 'Шукаєте Senior AQA / SDET, який швидко увійде в проект, писатиме надійний код і пришвидшить цикли зворотного зв’язку до деплою? Давайте зробимо шлях до production зрозумілішим.',
    contactText: 'Я допомагаю командам скорочувати цикли зворотного зв’язку та впевненіше поставляти продукт через надійну автоматизацію й практичні системи якості.',
    email: 'Написати', linkedin: 'LinkedIn', github: 'GitHub', blog: 'Перейти до блогу',
    footer: 'З фокусом на якість, ясність і корисний результат.',
  },
}

export default function Home({ posts }: { posts: PostMeta[] }) {
  const { lang, setLang } = useLanguage('en')
  const copy = profile[lang]
  const visiblePosts = posts.filter(post => post.lang === lang).slice(0, 3)

  return <>
    <Head><title>{copy.metaTitle}</title><meta name="description" content={copy.metaDescription} /></Head>
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">{lang === 'uk' ? 'Перейти до вмісту' : 'Skip to content'}</a>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label={lang === 'uk' ? 'OD. — головна' : 'OD. — home'}>OD<span>.</span></a>
        <nav className="desktop-nav" aria-label={lang === 'uk' ? 'Основна навігація' : 'Primary navigation'}>
          <Link href={{ pathname: '/certificates', query: { lang } }}>{lang === 'uk' ? 'Сертифікати' : 'Certificates'}</Link>
          <a href="#experience">{copy.nav[0]}</a>
          <a href="#expertise">{copy.nav[1]}</a>
          <a href="#projects">{copy.nav[2]}</a>
          <Link href={{ pathname: '/knowledge', query: { lang } }}>{copy.nav[3]}</Link>
          <Link href={{ pathname: '/blog', query: { lang } }}>{copy.nav[4]}</Link>
          <a href="#contact">{copy.nav[5]}</a>
        </nav>
        <MobileNavigation lang={lang}>
          <Link href={{ pathname: '/certificates', query: { lang } }}>{lang === 'uk' ? 'Сертифікати' : 'Certificates'}</Link>
          <a href="#experience">{copy.nav[0]}</a>
          <a href="#expertise">{copy.nav[1]}</a>
          <a href="#projects">{copy.nav[2]}</a>
          <Link href={{ pathname: '/knowledge', query: { lang } }}>{copy.nav[3]}</Link>
          <Link href={{ pathname: '/blog', query: { lang } }}>{copy.nav[4]}</Link>
          <a href="#contact">{copy.nav[5]}</a>
        </MobileNavigation>
        <LanguageSelector value={lang} onChange={setLang} className="language-select" />
      </header>

      <main id="main-content" tabIndex={-1}>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" />{copy.eyebrow}</p><h1>{copy.headline}</h1><p className="hero-intro">{copy.intro}</p>
          <div className="hero-actions"><a className="button button-primary" href="mailto:doroshenkoaldm@gmail.com">{copy.primaryCta}<span aria-hidden="true">↗</span></a><a className="button button-secondary" href="#experience">{copy.secondaryCta}</a><ResumeDownload uiLanguage={lang} /></div>
          <p className="availability">{copy.availability}</p>
        </div>
        <div className="portrait-wrap">
          {/* The adjacent visible caption already names the portrait. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}<img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/avatar.png`} alt="" />
          <div className="portrait-caption"><span><SeasonalHat /> Oleksandr Doroshenko</span><small>Quality engineering · Odesa, UA</small></div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Career highlights">{copy.proof.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section>

      <section className="section experience-section" id="experience">
        <div className="section-heading"><p className="section-index">01 / EXPERIENCE</p><div><h2>{copy.experienceTitle}</h2><p>{copy.experienceIntro}</p></div></div>
        <div className="timeline">{copy.jobs.map(job => <article className="timeline-row" key={job.company}><h3>{job.company}</h3><p className="job-role">{job.role}</p><p>{job.detail}</p></article>)}</div>
      </section>

      <section className="section expertise-section" id="expertise">
        <div className="section-heading compact-heading"><p className="section-index">02 / EXPERTISE</p><div><h2>{copy.expertiseTitle}</h2></div></div>
        <div className="expertise-grid">{copy.expertise.map(item => <article className="expertise-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading"><p className="section-index">03 / PROJECTS</p><div><h2>{copy.projectsTitle}</h2><p>{copy.projectsIntro}</p></div></div>
        <div className="project-list">{copy.projects.map(project => <article className="project-row" key={project.name}><div><p>{project.label}</p><h3>{project.name}</h3></div><p>{project.detail}</p><span aria-hidden="true">↗</span></article>)}</div>
      </section>

      <section className="section home-knowledge-section" id="knowledge">
        <div className="section-heading">
          <p className="section-index">04 / KNOWLEDGE</p>
          <div><h2>{copy.knowledgeTitle}</h2><p>{copy.knowledgeIntro}</p></div>
        </div>
        <Link className="knowledge-home-link" href={{ pathname: '/knowledge', query: { lang } }}>{copy.knowledgeCta}<span aria-hidden="true">→</span></Link>
      </section>

      <section className="section home-blog-section" id="blog">
        <div className="section-heading">
          <p className="section-index">05 / BLOG</p>
          <div><h2>{copy.blogTitle}</h2><p>{copy.blogIntro}</p></div>
        </div>
        <div className="home-blog-list">
          {visiblePosts.length === 0 ? <p className="empty-state">{copy.blogEmpty}</p> : visiblePosts.map((post, index) => (
            <article key={post.slug}>
              <span>0{index + 1}</span>
              <div><p className="post-date">{post.date}</p><h3><Link href={{ pathname: `/blog/${post.slug}`, query: { lang } }}>{post.title}</Link></h3>{post.summary && <p className="post-summary">{post.summary}</p>}</div>
              <Link aria-label={post.title} href={{ pathname: `/blog/${post.slug}`, query: { lang } }}>↗</Link>
            </article>
          ))}
        </div>
        <Link className="blog-index-link" href={{ pathname: '/blog', query: { lang } }}>{copy.blogCta}<span aria-hidden="true">↗</span></Link>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-index">06 / CONTACT</p><p className="contact-eyebrow">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2><p className="contact-copy">{copy.contactText}</p>
        <div className="contact-links"><a href="mailto:doroshenkoaldm@gmail.com">{copy.email}<span>↗</span></a><a href="https://www.linkedin.com/in/oleksandr-doroshenko-3a426a134" target="_blank" rel="noreferrer">{copy.linkedin}<span>↗</span></a><a href="https://github.com/AlexnderDoroshenko" target="_blank" rel="noreferrer">{copy.github}<span>↗</span></a><Link href={{ pathname: '/blog', query: { lang } }}>{copy.blog}<span>↗</span></Link></div>
      </section>

      </main>
      <footer><SeasonalFooterDecor /><span>© {new Date().getFullYear()} Oleksandr Doroshenko</span><span>{copy.footer}</span></footer>
    </div>
  </>
}

export async function getStaticProps() {
  return { props: { posts: getAllPostMetas() } }
}
