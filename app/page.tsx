import type { Metadata } from 'next'
import Image from 'next/image'
import LiquidGlassLayer from '@/components/liquid-glass-layer'
import ThemeToggle from '@/components/theme-toggle'

export const metadata: Metadata = {
    title: 'Portfolio',
    description:
        'Freetime Maker — Web and Android developer building open-source applications. Explore selected projects, technologies, and ways to get in touch.',
    alternates: { canonical: '/' },
}

const technologyTones = {
    Kotlin: 'lavender',
    'Jetpack Compose': 'blue',
    'Material 3': 'peach',
    Room: 'mint',
    Ktor: 'primary',
    Supabase: 'mint',
} as const

const projects = [
    {
        name: 'GeoWeather',
        category: 'Weather · Android',
        description:
            'A weather application with location search and weather information',
        image: '/images/geoweather_icon.png',
        screenshot: '/images/geoweather_action.png',
        href: 'https://github.com/FreetimeMaker/GeoWeather',
        color: 'mint',
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Ktor'] as const,
    },
    {
        name: 'SuperSMP Companion',
        category: 'Community · Android',
        description:
            'An Android companion for the SuperSMP community, with shop discovery and an interactive community map.',
        image: '/images/ssmpc_icon.png',
        screenshot: '/images/ssmpc_action.png',
        href: 'https://github.com/FreetimeMaker/SuperSMP-Companion-App',
        color: 'peach',
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Ktor'] as const,
    },
    {
        name: 'Luma Store',
        category: 'App Store · Android',
        description:
            'An Android app store for browsing supported sources, viewing app details, and managing applications in one place.',
        image: '/images/luma_store_icon.png',
        screenshot: '/images/luma_store_action.png',
        screenshotAlt:
            'Luma Store Discover tab with featured apps and categories',
        href: 'https://github.com/FreetimeMaker/Luma-Store-Android',
        color: 'lavender',
        stack: ['Kotlin', 'Jetpack Compose', 'Ktor', 'Supabase'] as const,
    },
    {
        name: 'Dualist',
        category: 'Productivity · Android',
        description:
            'A task management application for organizing everyday work and keeping track of what needs to get done.',
        image: '/images/dualist_icon.png',
        screenshot: '/images/dualist_action.png',
        screenshotAlt: 'Dualist with the New Task dialog open',
        href: 'https://github.com/FreetimeMaker/Dualist',
        color: 'blue',
        stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room'] as const,
    },
]

const storeProjects = [
    {
        name: 'Freetime Makers Spider-Gwen mod',
        platform: 'Opera GX · Browser mod',
        store: 'GX.store',
        description:
            'Give Opera GX a Spider-Gwen-inspired look and sound with a custom theme, wallpaper, background music, browser sounds, and shaders.',
        image: '/images/spider-gwen-mod.png',
        imageAlt: 'Spider-Gwen mod cover from the GX.store listing',
        href: 'https://store.gx.me/de/mods/6wv7uv/freetime-makers-spider-gwen-mod/',
        features: ['Theme & wallpaper', 'Music & sounds', 'Shaders'],
    },
]

const technologies = [
    ['Kotlin', 'kt', 'lavender'],
    ['Java', 'java', 'peach'],
    ['C#', 'cs', 'lavender'],
    ['HTML', 'html', 'peach'],
    ['CSS', 'css', 'blue'],
    ['Git', 'git', 'mint'],
    ['GitHub', 'gh', 'primary'],
    ['GitLab', 'gitlab', 'peach'],
    ['Linux', 'linux', 'mint'],
]

const links = [
    [
        'Luma Store',
        'Discover and submit applications',
        'https://luma.free-time.me',
    ],
    [
        'Repositories',
        'Use my F-Droid, APT, YUM or Maven Repository',
        'https://repo.free-time.me',
    ],
    ['Blog', 'Development notes and updates', 'https://blog.free-time.me'],
    [
        'Documentation',
        'Guides and project resources',
        'https://docs.free-time.me',
    ],
    [
        'All API dashboard',
        'Dashboard for All API and more',
        'https://dashboard.free-time.me',
    ],
    [
        'Cat Clicker',
        'Web Clicker Game that is all about Cats',
        'https://cat.free-time.me',
    ],
]

function ExpressiveFlower({ className }: { className: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 200 200"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
        >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <ellipse
                    key={angle}
                    cx="100"
                    cy="58"
                    rx="30"
                    ry="56"
                    transform={`rotate(${angle} 100 100)`}
                />
            ))}
        </svg>
    )
}

export default function HomePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Person',
                        name: 'Freetime Maker',
                        url: 'https://free-time.me',
                        jobTitle: 'Web and Android Developer',
                        sameAs: ['https://github.com/FreetimeMaker'],
                    }),
                }}
            />
            <a className="skip-link" href="#main-content">
                Skip to content
            </a>
            <header className="site-header shell">
                <a
                    className="wordmark"
                    href="#"
                    aria-label="Freetime Maker home"
                >
                    <Image
                        className="brand-icon"
                        src="/images/logo.png"
                        alt=""
                        width={44}
                        height={44}
                    />
                    <span>Freetime Maker</span>
                </a>
                <nav aria-label="Main navigation">
                    <LiquidGlassLayer />
                    <a href="#projects">Projects</a>
                    <a href="#downloads">Downloads</a>
                    <a href="#about">About</a>
                    <a href="#links">Resources</a>
                    <a href="#contact">
                        Contact <span aria-hidden="true">↗</span>
                    </a>
                </nav>
                <ThemeToggle />
            </header>
            <main id="main-content">
                <section className="hero shell" aria-labelledby="hero-title">
                    <div className="hero-copy">
                        <LiquidGlassLayer radius={32} />
                        <p className="eyebrow">
                            <span className="status-dot" /> WEB, ANDROID & OPEN
                            SOURCE
                        </p>
                        <h1 id="hero-title">
                            Building apps.
                            <br />
                            Sharing code.
                            <br />
                            <span>Always learning.</span>
                        </h1>
                        <p className="hero-description">
                            I’m Freetime Maker, a web and Android developer
                            creating practical applications and sharing the work
                            through open source.
                        </p>
                        <div className="hero-actions">
                            <a className="button primary" href="#projects">
                                View selected projects{' '}
                                <span aria-hidden="true">↘</span>
                            </a>
                            <a
                                className="text-link"
                                href="https://github.com/FreetimeMaker"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </div>
                    <aside
                        className="developer-panel"
                        aria-label="Development focus"
                    >
                        <LiquidGlassLayer radius={32} />
                        <ExpressiveFlower className="panel-flower" />
                        <div className="panel-header">
                            <Image
                                className="panel-mark"
                                src="/images/logo.png"
                                alt=""
                                width={40}
                                height={40}
                            />
                            <span>INDEPENDENT DEVELOPER</span>
                        </div>
                        <p className="panel-title">
                            Ideas into
                            <br />
                            working software.
                        </p>
                        <dl className="focus-list">
                            <div>
                                <dt>01 / Android</dt>
                                <dd>Applications for everyday use</dd>
                            </div>
                            <div>
                                <dt>02 / Web</dt>
                                <dd>Experiences built for the browser</dd>
                            </div>
                            <div>
                                <dt>03 / Open source</dt>
                                <dd>Code you can explore and build on</dd>
                            </div>
                        </dl>
                        <a
                            className="panel-link"
                            href="https://github.com/FreetimeMaker"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            github.com/FreetimeMaker{' '}
                            <span aria-hidden="true">↗</span>
                        </a>
                    </aside>
                    <div className="hero-bottom">
                        <span>Independent projects. Open-source code.</span>
                        <a href="#projects">
                            Explore my work <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                </section>
                <section
                    className="section shell"
                    id="projects"
                    aria-labelledby="projects-title"
                >
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">01 / SELECTED PROJECTS</p>
                            <h2 id="projects-title">
                                Applications with
                                <br />a practical purpose.
                            </h2>
                        </div>
                        <p>
                            A selection of Android apps
                            <br />
                            and open-source developer tools.
                        </p>
                    </div>
                    <div className="project-grid">
                        {projects.map((project, index) => (
                            <a
                                className={`project-card ${project.color} ${index < 2 ? 'featured' : ''}`}
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={project.name}
                            >
                                <div className="project-visual">
                                    <span className="project-number">
                                        0{index + 1}
                                    </span>
                                    <div className="project-app-icon">
                                        <Image
                                            src={project.image}
                                            alt=""
                                            width={88}
                                            height={88}
                                        />
                                    </div>
                                    <Image
                                        className="project-screen"
                                        src={project.screenshot}
                                        alt={
                                            project.screenshotAlt ??
                                            `${project.name} application preview`
                                        }
                                        width={240}
                                        height={480}
                                    />
                                    <span
                                        className="project-open"
                                        aria-hidden="true"
                                    >
                                        ↗
                                    </span>
                                </div>
                                <div className="project-info">
                                    <p className="eyebrow">
                                        {project.category}
                                    </p>
                                    <h3>{project.name}</h3>
                                    <p>{project.description}</p>
                                    <ul
                                        className="project-stack"
                                        aria-label={`${project.name} technology stack`}
                                    >
                                        {project.stack.map((technology) => (
                                            <li
                                                className={`stack-chip stack-chip--${technologyTones[technology]}`}
                                                key={technology}
                                            >
                                                {technology}
                                            </li>
                                        ))}
                                    </ul>
                                    <span className="project-source">
                                        View source on GitHub{' '}
                                        <span aria-hidden="true">↗</span>
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </section>
                <section
                    className="section shell downloads-section"
                    id="downloads"
                    aria-labelledby="downloads-title"
                >
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">02 / DOWNLOADS & STORES</p>
                            <h2 id="downloads-title">
                                Made to be used.
                                <br />
                                Ready to explore.
                            </h2>
                        </div>
                        <p>
                            Find my published creations
                            <br />
                            on their official store pages.
                        </p>
                    </div>
                    <div className="store-projects">
                        {storeProjects.map((project) => (
                            <article className="store-card" key={project.href}>
                                <div className="store-cover">
                                    <Image
                                        src={project.image}
                                        alt={project.imageAlt}
                                        width={640}
                                        height={360}
                                        sizes="(max-width: 720px) calc(100vw - 52px), (max-width: 1264px) 48vw, 576px"
                                    />
                                    <span className="store-badge">
                                        {project.store}
                                    </span>
                                </div>
                                <div className="store-info">
                                    <p className="eyebrow">
                                        {project.platform}
                                    </p>
                                    <h3>{project.name}</h3>
                                    <p className="store-description">
                                        {project.description}
                                    </p>
                                    <ul
                                        className="store-features"
                                        aria-label={`${project.name} features`}
                                    >
                                        {project.features.map((feature) => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                                    <a
                                        className="button primary"
                                        href={project.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Get ${project.name} on ${project.store}`}
                                    >
                                        Get it on {project.store}{' '}
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                    <p className="store-note">
                                        Opens the store listing. Opera GX is
                                        required to use this mod.
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                <section className="about-section" id="about">
                    <div className="shell about-grid">
                        <div>
                            <p className="eyebrow">03 / ABOUT</p>
                            <h2>
                                Curious by nature.
                                <br />
                                Developer by practice
                                <span className="accent">.</span>
                            </h2>
                        </div>
                        <div className="about-copy">
                            <p>
                                I’m Freetime Maker, an independent developer
                                focused on web and Android applications. I enjoy
                                turning an initial idea into software that
                                solves a practical problem.
                            </p>
                            <p>
                                My personal projects are a space to explore
                                technologies, develop my skills, and share what
                                I learn. Open source makes that process
                                transparent and gives others the opportunity to
                                contribute.
                            </p>
                            <a
                                className="text-link"
                                href="https://github.com/FreetimeMaker"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Explore my GitHub{' '}
                                <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                        <div className="toolbox">
                            <p className="eyebrow">LANGUAGES & TOOLS</p>
                            <div className="technology-list">
                                {technologies.map(([name, image, tone]) => (
                                    <div
                                        className={`technology technology--${tone}`}
                                        key={name}
                                    >
                                        <span
                                            className="technology-icon-container"
                                            aria-hidden="true"
                                        >
                                            <Image
                                                className="technology-icon"
                                                src={`/images/${image}.png`}
                                                alt=""
                                                width={28}
                                                height={28}
                                            />
                                        </span>
                                        <span>{name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                <section
                    className="section shell"
                    aria-labelledby="links-title"
                    id="links"
                >
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">04 / RESOURCES</p>
                            <h2 id="links-title">
                                Beyond the
                                <br />
                                source code.
                            </h2>
                        </div>
                    </div>
                    <div className="link-grid">
                        {links.map(([name, description, href]) => (
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={name}
                            >
                                <div>
                                    <h3>{name}</h3>
                                    <p>{description}</p>
                                </div>
                                <span aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </div>
                </section>
                <section className="contact-section shell" id="contact">
                    <LiquidGlassLayer radius={32} />
                    <ExpressiveFlower className="contact-flower" />
                    <p className="eyebrow">05 / GET IN TOUCH</p>
                    <h2>
                        Have a project in mind?
                        <br />
                        <span>Let’s talk.</span>
                    </h2>
                    <a
                        className="button primary"
                        href="mailto:FreetimeMaker@proton.me"
                        target="_blank"
                    >
                        Send me an email <span aria-hidden="true">↗</span>
                    </a>
                    <p>
                        You can also find me on{' '}
                        <a
                            href="https://github.com/FreetimeMaker"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                        .
                    </p>
                </section>
            </main>
            <footer className="site-footer shell">
                <a className="wordmark" href="#">
                    Freetime Maker
                </a>
                <span>
                    © {new Date().getFullYear()} · Freetime Maker. Licensed
                    under the GPL-v3.0 · Built with purpose.
                </span>
                <a
                    href="https://donation.free-time.me"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Support my work ↗
                </a>
            </footer>
        </>
    )
}
