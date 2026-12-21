import Head from 'next/head'
import SiteHeader from '../components/SiteHeader'
import { useLanguage } from '../hooks/useLanguage'
import { certificates } from '../lib/certificates'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export default function Certificates() {
  const { lang, setLang } = useLanguage('en')
  const copy = lang === 'uk' ? {
    title: 'Навчання та практичний досвід.',
    intro: 'Вибрані сертифікати з автоматизації тестування, AI, Python та інформаційної безпеки. Кожен документ можна переглянути в оригіналі.',
    label: 'Сертифікати', skip: 'Перейти до вмісту', open: 'Відкрити документ',
    undated: 'Дату не зазначено в документі',
    expires: 'Термін дії до',
    kinds: { course: 'Завершення курсу', participation: 'Участь у проєкті', path: 'Навчальна програма', certification: 'Сертифікація', badge: 'Практичний skill badge', attendance: 'Участь у події' },
    verify: 'Сторінка сертифіката',
    groups: { qa: 'Тестування та командна практика', ai: 'AI та інструменти розробки', python: 'Python, cloud та аналіз даних', security: 'Інформаційна безпека', engineering: 'Додаткові інженерні знання', community: 'Конференції та спільнота' },
    communityIntro: 'Участь у конференціях, мітапах та зустрічах професійної спільноти.',
    history: 'Документи підтверджують навчання та участь на момент їх отримання. Вступні курси збережені як частина професійного шляху.',
  } : {
    title: 'Learning and practical experience.',
    intro: 'Selected certificates in test automation, AI, Python, and information security. Each original document is available to view.',
    label: 'Certificates', skip: 'Skip to content', open: 'Open document',
    undated: 'No date stated in the document',
    expires: 'Valid until',
    kinds: { course: 'Course completion', participation: 'Project participation', path: 'Learning path', certification: 'Certification', badge: 'Hands-on skill badge', attendance: 'Event attendance' },
    verify: 'Certificate page',
    groups: { qa: 'Testing and team practice', ai: 'AI and developer tools', python: 'Python, cloud, and data analysis', security: 'Information security', engineering: 'Additional engineering knowledge', community: 'Conferences and community' },
    communityIntro: 'Participation in conferences, meetups, and professional community events.',
    history: 'These documents record learning and participation at the time they were awarded. Introductory courses are included as part of my professional journey.',
  }

  function displayDate(date: string) {
    return date.length === 4 ? date : new Intl.DateTimeFormat(lang === 'uk' ? 'uk-UA' : 'en-GB', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    }).format(new Date(date))
  }

  return <>
    <Head><title>{copy.label} | Oleksandr Doroshenko</title><meta name="description" content={copy.intro} /></Head>
    <div className="inner-page">
      <a className="skip-link" href="#main-content">{copy.skip}</a>
      <SiteHeader lang={lang} onLanguageChange={setLang} section="certificates" />
      <main id="main-content" tabIndex={-1}>
        <section className="inner-hero">
          <p className="section-index">{copy.label} · {certificates.length}</p>
          <h1>{copy.title}</h1><p>{copy.intro}</p>
        </section>
        <div className="certificate-list">
          {(['qa', 'ai', 'python', 'security', 'engineering', 'community'] as const).map(category => <section className="certificate-group" key={category} aria-labelledby={`certificates-${category}`}>
            <h2 id={`certificates-${category}`}>{copy.groups[category]}</h2>
            {category === 'community' && <p>{copy.communityIntro}</p>}
            <div className="certificate-grid">
              {certificates.filter(certificate => certificate.category === category).map(certificate => {
                const document = `${basePath}/certificates/${certificate.id}.${certificate.format}`
                return <article className="certificate-entry" key={certificate.id}>
                  <div className="certificate-preview">
                    {certificate.preview ? <svg viewBox={certificate.preview.viewBox} role="img" aria-label={certificate.title[lang]}>
                      <image href={`${basePath}/certificates/${certificate.id}.png`} width={certificate.preview.width} height={certificate.preview.height} />
                    </svg> : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={`${basePath}/certificates/${certificate.id}.png`} alt={certificate.title[lang]} loading="lazy" />
                    )}
                  </div>
                  <div className="certificate-entry-copy">
                    <p className="certificate-issuer">{certificate.issuer}</p>
                    <h3>{certificate.title[lang]}</h3>
                    <p>{copy.kinds[certificate.kind]}</p>
                    {certificate.description && <p>{certificate.description[lang]}</p>}
                    <p className="certificate-date">{certificate.date
                      ? <time dateTime={certificate.date}>{displayDate(certificate.date)}</time>
                      : copy.undated}</p>
                    {certificate.expires && <p>{copy.expires}: <time dateTime={certificate.expires}>{displayDate(certificate.expires)}</time></p>}
                    <a href={document}>{copy.open} ({certificate.format.toUpperCase()})<span className="sr-only">: {certificate.title[lang]}</span></a>
                    {certificate.verificationUrl && <a href={certificate.verificationUrl}>{copy.verify}<span className="sr-only">: {certificate.title[lang]}</span></a>}
                  </div>
                </article>
              })}
            </div>
          </section>)}
          <p className="certificate-note">{copy.history}</p>
        </div>
      </main>
    </div>
  </>
}
