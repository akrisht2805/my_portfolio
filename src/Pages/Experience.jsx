import React from 'react'
import ExperienceCard from '../Components/Experience/ExperienceCard';
import { data } from '../Components/Experience/experienceData';

const Experience = () => {

  return (
    <section id='experience' className='max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-32'>
      <h2 className='section-title mb-12'>Experience</h2>
      {
        data?.map((items) =>
            <ExperienceCard key={items.id} details={items} />
        )
      }
    </section>
  )
}

export default Experience;
