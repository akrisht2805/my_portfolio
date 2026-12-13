import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { BiLoader } from 'react-icons/bi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [formError, setFormError] = useState({
    name: false,
    email: false,
    message: false,
  })

  const [isLoading, setIsLoading] = useState(false);

  const notify = () => toast("Successfully Sent!");

  const validateForm = (data) => {
    const errors = {
      name: data.name.length <= 2,
      email: !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(data.email),
      message: data.message.length <= 100,
    }
    setFormError(errors)
    return !Object.values(errors).some(error => error);
  }

  const handleOnChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setFormError(prev => ({ ...prev, [name]: false }))
  }

  const handleOnSubmit = (e) => {
    e.preventDefault()
    if (validateForm(formData)) {

      // keys match the EmailJS "Contact Us" template: {{name}}, {{email}}, {{title}}, {{message}}, {{time}}
      const requestObj = {
        name: formData.name,
        email: formData.email,
        title: `Portfolio message from ${formData.name}`,
        message: formData.message,
        time: new Date().toLocaleString(),
      };

      let serviceId = import.meta.env.VITE_SERVICE_ID;
      let templateId = import.meta.env.VITE_TEMPLATE_ID;
      let publicKey = import.meta.env.VITE_PUBLIC_KEY;

      setIsLoading(true);
      emailjs
        .send(serviceId, templateId, requestObj, publicKey)
        .then(() => {
          setFormData(() => ({ name: "", email: "", message: "" }));
          notify();
        })
        .catch((err) => {
          console.error(err);
          toast.error("Couldn't send your message. Please try again or reach me on LinkedIn.");
        }).finally(() => {
          setIsLoading(false);
        })

    }
  }

  return (
    <section id='contact' className='max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-32 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16'>
      <div>
        <ToastContainer theme='dark' />
        <h2 className='section-title'>Let&apos;s talk</h2>
        <p className='mt-4 max-w-sm text-lg text-zinc-300'>Hiring for backend or platform work, or want to chat about Kafka and Spring Boot? Send a message.</p>
      </div>
      <div>

        <form onSubmit={handleOnSubmit} noValidate>
          <div className='mb-4'>
            <label htmlFor='name' className='block mb-1.5 text-sm font-medium text-zinc-200'>Your Name <span className='text-red-400' aria-hidden='true'>*</span></label>
            <input
              className='h-11 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-white placeholder:text-zinc-400 transition-colors focus:border-blue-400 focus:outline-none'
              id='name'
              type='text'
              name='name'
              value={formData.name}
              placeholder='Enter your name'
              onChange={handleOnChange}
            />
            {formError.name && <span className='mt-1 block text-red-400 text-sm'>Enter a valid name!</span>}
          </div>
          <div className='mb-4'>
            <label htmlFor='email' className='block mb-1.5 text-sm font-medium text-zinc-200'>Your Email <span className='text-red-400' aria-hidden='true'>*</span></label>
            <input
              className='h-11 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-white placeholder:text-zinc-400 transition-colors focus:border-blue-400 focus:outline-none'
              id='email'
              type='email'
              name='email'
              value={formData.email}
              placeholder='Ex: xyz@gmail.com'
              onChange={handleOnChange}
            />
            {formError.email && <span className='mt-1 block text-red-400 text-sm'>Enter a valid email!</span>}
          </div>
          <div className='mb-6'>
            <label htmlFor='message' className='block mb-1.5 text-sm font-medium text-zinc-200'>Your Message <span className='text-red-400' aria-hidden='true'>*</span></label>
            <textarea
              className='py-2 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-white placeholder:text-zinc-400 transition-colors focus:border-blue-400 focus:outline-none'
              rows={7}
              id='message'
              name='message'
              value={formData.message}
              placeholder='Do you have anything to say?'
              onChange={handleOnChange}
            />
            {formError.message && <span className='mt-1 block text-red-400 text-sm'>Enter message with minimum 100 characters!</span>}
          </div>
          <button
            type='submit'
            className='inline-flex items-center gap-2 rounded-lg bg-blue-400 px-6 py-3 font-semibold text-black transition-colors hover:bg-blue-300 disabled:opacity-50 disabled:cursor-not-allowed'
            disabled={Object.values(formError).some(error => error)}
          >
            {isLoading ? <><BiLoader className='animate-spin' aria-hidden='true' /> Sending</> : "Send message"}
          </button>
        </form>
      </div>
    </section>
  )
};

export default Contact