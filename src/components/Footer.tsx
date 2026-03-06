import { portfolioData } from '@/data/portfolio'

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-surface-2 border-t border-foreground/10 py-10 text-center transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                <p className="font-body text-sm text-foreground/70">
                    © {currentYear} {portfolioData.person.name} · {portfolioData.person.university}
                </p>
                <a
                    href={`mailto:${portfolioData.person.email}`}
                    className="font-body text-brand-gold hover:text-brand-gold-light transition-colors duration-300 inline-block text-sm"
                >
                    {portfolioData.person.email}
                </a>
                <p className="font-mono text-xs text-foreground/40 pt-2 border-t border-foreground/10 mt-4">
                    Developed by{' '}
                    <a
                        href="mailto:mosesnirupan@gmail.com"
                        className="text-brand-blue hover:text-brand-blue-light transition-colors duration-300"
                    >
                        mosesnirupan@gmail.com
                    </a>
                </p>
            </div>
        </footer>
    )
}
