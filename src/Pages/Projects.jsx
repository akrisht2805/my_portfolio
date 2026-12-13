import React from 'react'
import { data } from '../Components/Projects/ProjectData';
import ProjectCard from '../Components/Projects/ProjectCard';

const Projects = () => {
  return (
    <section id='projects' className='max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-32'>
      <h2 className='section-title'>Side projects</h2>
      <div className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {data?.map((items) => <ProjectCard key={items.id} details={items} />)}
      </div>
    </section>
  )
}

export default Projects;
