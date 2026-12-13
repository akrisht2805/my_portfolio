import React from 'react'
import { FiArrowUpRight } from 'react-icons/fi';
import { RESUME_URL } from '../Components/socials';
import CountUp from '../Components/CountUp';

const facts = [
    { value: '4+ yrs', label: 'building production backends' },
    { value: '500+', label: 'LeetCode problems solved' },
    { value: 'B.Tech', label: 'Computer Science & Engineering' },
];

const About = () => {
    return (
        <section id='about' className='max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-32 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16'>
            <div>
                <h2 className='section-title'>About</h2>
                <dl className='mt-10 space-y-6'>
                    {facts.map((f) =>
                        <div key={f.label}>
                            <dt className='sr-only'>{f.label}</dt>
                            <dd className='font-display text-3xl font-bold text-white tabular-nums'><CountUp value={f.value} /></dd>
                            <dd className='text-sm text-zinc-400'>{f.label}</dd>
                        </div>
                    )}
                </dl>
            </div>

            <div className='max-w-[68ch] space-y-6 text-base md:text-lg text-zinc-300 leading-relaxed'>
                <p>
                    I am a Senior Software Engineer at Intraedge, working for Citizens Bank, where I build <span className='text-white font-medium'>event-driven Java/Spring Boot microservices with Kafka and RAG</span>. My AI-Assisted Vendor Notification System turns vendor outage notices into ServiceNow incidents automatically, cutting processing time by over 95% (2–3 days to under 1 hour).
                </p>
                <p>
                    Before that I built <span className='text-white font-medium'>Xponent Power</span>, a solar awning and energy monitoring platform for RVs on AWS, and the Allocation Management System at Cognologix.
                </p>
                <p>
                    With a solid foundation in <span className='text-white font-medium'>data structures, algorithms and low-level design</span>, I enjoy solving complex problems and working with cross-functional teams to ship high-quality software. I hold a B.Tech in Computer Science and Engineering and have solved 500+ problems on LeetCode.
                </p>
                <p>
                    Outside of coding, I love traveling, play online games, and am into photography: for me it is a way to capture moments, not just a hobby.
                </p>
                <a href={RESUME_URL} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-5 py-3 font-semibold text-white transition-colors hover:border-zinc-400'>
                    View resume
                    <FiArrowUpRight aria-hidden='true' />
                </a>
            </div>
        </section>
    )
}

export default About;
