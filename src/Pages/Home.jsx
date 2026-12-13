import React from 'react'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { socials, RESUME_URL } from '../Components/socials';

const stack = ['Java', 'Spring Boot', 'Kafka', 'AWS', 'PostgreSQL', 'RAG', 'Docker', 'React'];

const pipeline = [
    { step: 'RSS + O365 email', note: '50 threads · ETag · dedup' },
    { step: 'Kafka', note: 'normalized events' },
    { step: 'Vendor Processor', note: 'RAG validate + enrich' },
    { step: 'ServiceNow', note: 'incident auto-created' },
];

const Home = () => {
    return (
        <section id='home' className='relative overflow-hidden'>
            <div aria-hidden='true' className='pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(39_39_42/0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgb(39_39_42/0.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]' />

            <div className='relative max-w-6xl mx-auto px-5 md:px-8 min-h-[calc(100svh-4rem)] py-16 grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center'>
                <div className='rise'>
                    <p className='inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-sm text-zinc-300'>
                        <span className='h-2 w-2 rounded-full bg-emerald-400' aria-hidden='true' />
                        Senior Software Engineer at Intraedge · Citizens Bank
                    </p>

                    <h1 className='mt-6 text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.035em] leading-[0.95] text-white'>
                        Hi, I&apos;m <span className='text-blue-400'>Akrisht</span>.
                    </h1>

                    <p className='mt-6 max-w-xl text-lg md:text-xl text-zinc-300 leading-relaxed'>
                        I build <span className='text-white font-medium'>event-driven Java / Spring Boot microservices</span> with
                        Kafka, AWS and RAG, focused on performance, reliability and code quality.
                    </p>

                    <div className='mt-9 flex flex-wrap items-center gap-3'>
                        <a href='#experience' className='group inline-flex items-center gap-2 rounded-lg bg-blue-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-blue-300'>
                            See my work
                            <FiArrowRight className='transition-transform group-hover:translate-x-0.5' aria-hidden='true' />
                        </a>
                        <a href={RESUME_URL} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-5 py-3 font-semibold text-white transition-colors hover:border-zinc-400'>
                            Resume
                            <FiArrowUpRight aria-hidden='true' />
                        </a>
                        <ul className='flex items-center gap-1 ml-1'>
                            {socials.map(({ name, url, Icon }) =>
                                <li key={name}>
                                    <a href={url} target='_blank' rel='noreferrer' aria-label={name} className='grid place-items-center h-11 w-11 rounded-lg text-zinc-400 transition-colors hover:text-white hover:bg-zinc-900'>
                                        <Icon className='text-xl' aria-hidden='true' />
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>

                    <ul className='mt-12 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400' aria-label='Core stack'>
                        {stack.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                </div>

                <figure className='rise [animation-delay:150ms] hidden lg:block rounded-2xl border border-zinc-800 bg-zinc-950/90 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)]'>
                    <div className='flex items-center justify-between border-b border-zinc-800 px-5 py-3'>
                        <span className='font-mono text-xs text-zinc-400'>vendor-notification-pipeline</span>
                        <span className='text-xs text-emerald-400'>live in production</span>
                    </div>
                    <ol className='p-5 space-y-3'>
                        {pipeline.map((p, i) =>
                            <li key={p.step} className='flex items-start gap-4'>
                                <span className='mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-blue-400/40 text-xs text-blue-300 tabular-nums'>{i + 1}</span>
                                <div>
                                    <p className='font-mono text-sm text-white'>{p.step}</p>
                                    <p className='text-sm text-zinc-400'>{p.note}</p>
                                </div>
                            </li>
                        )}
                    </ol>
                    <figcaption className='border-t border-zinc-800 px-5 py-4'>
                        <span className='block whitespace-nowrap font-display text-3xl font-bold text-white tabular-nums'>2–3 days → &lt;1 hr</span>
                        <span className='text-sm text-zinc-400'>vendor notice to incident</span>
                    </figcaption>
                </figure>
            </div>
        </section>
    )
}

export default Home;
