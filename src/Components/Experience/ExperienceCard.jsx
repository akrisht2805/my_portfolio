import React from 'react';
import CountUp from '../CountUp';

const ExperienceCard = ({ details }) => {
    return (
        <article className='text-white rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-10 mb-10'>
            <header className='flex flex-col md:flex-row md:items-center gap-5 border-b border-zinc-800 pb-6'>
                {details.logo
                    ? <img className='w-16 h-16 rounded-xl bg-white object-contain' src={details.logo} alt={`${details.companyName} logo`} />
                    : <div className='w-16 h-16 rounded-xl bg-blue-400/10 border border-blue-400/30 text-blue-300 text-2xl font-bold grid place-items-center' aria-hidden='true'>{details.companyName[0]}</div>}
                <div className='flex-1'>
                    <h3 className='text-2xl md:text-3xl font-bold'>{details.designation}</h3>
                    <p className='text-lg text-blue-400 font-medium'>{details.companyName}</p>
                </div>
                <span className='self-start md:self-center text-sm text-zinc-300 tabular-nums border border-zinc-700 rounded-full px-4 py-1'>
                    {details.duration}
                </span>
            </header>

            <p className='mt-6 text-lg text-zinc-300 leading-relaxed'>{details.summary}</p>

            <dl className='mt-8 grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800 rounded-xl overflow-hidden'>
                {details.metrics?.map((m) =>
                    <div key={m.label} className='bg-zinc-950 p-5'>
                        <dt className='sr-only'>{m.label}</dt>
                        <dd className='font-display text-4xl font-bold text-blue-400 tabular-nums'><CountUp value={m.value} /></dd>
                        <dd className='mt-1 text-sm text-zinc-400'>{m.label}</dd>
                    </div>
                )}
            </dl>

            <div className={`mt-10 grid grid-cols-1 gap-10 ${details.projects?.length > 1 ? 'lg:grid-cols-2 lg:gap-12' : ''}`}>
                {details.projects?.map((p) =>
                    <section key={p.name}>
                        <h4 className='text-xl font-semibold font-display'>{p.name}</h4>
                        <p className='text-sm text-zinc-400 mb-4'>{p.tagline}</p>
                        <ul className='space-y-2 pl-5 list-disc marker:text-blue-400 text-zinc-300 leading-relaxed'>
                            {p.description.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                        <ul className='mt-5 flex flex-wrap gap-2' aria-label='Tech stack'>
                            {p.tech.map((t) =>
                                <li key={t} className='text-xs font-medium text-blue-200 bg-blue-400/10 border border-blue-400/20 rounded-md px-2 py-1'>{t}</li>
                            )}
                        </ul>
                    </section>
                )}
            </div>
        </article>
    )
}

export default ExperienceCard;
