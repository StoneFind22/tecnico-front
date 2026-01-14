'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axiosInstance from '@/lib/axios';

const leadSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  phone: z.string().min(7, 'El teléfono debe tener al menos 7 caracteres'),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  course_of_interest: z.string().min(1, 'Seleccione un curso'),
  message: z.string().max(1000, 'El mensaje es muy largo').optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

const LeadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);
    try {
      await axiosInstance.post('/leads', data);
      setSuccess(true);
      reset();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al enviar el formulario. Intente de nuevo más tarde.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-slate-100">
      <div className="p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
             <img 
               src="/img/logo-encap.png" 
               alt="Logo ENCAP" 
               className="h-16 w-auto object-contain"
             />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">Contáctanos</h2>
          <p className="mt-2 text-sm text-slate-500">
            Completa el formulario y un asesor se comunicará contigo.
          </p>
        </div>
        
        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>¡Recibido! Nos pondremos en contacto pronto.</span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center">
             <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">Nombre Completo</label>
            <input
              {...register('name')}
              type="text"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-slate-900 placeholder-slate-500 ${
                errors.name ? 'border-red-400 bg-red-50' : 'border-slate-400 hover:border-indigo-400'
              }`}
              placeholder="Juan Pérez"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">WhatsApp / Teléfono</label>
            <input
              {...register('phone')}
              type="tel"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-slate-900 placeholder-slate-500 ${
                errors.phone ? 'border-red-400 bg-red-50' : 'border-slate-400 hover:border-indigo-400'
              }`}
              placeholder="987 654 321"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">Correo Electrónico <span className="text-slate-500 font-normal">(Opcional)</span></label>
            <input
              {...register('email')}
              type="email"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-slate-900 placeholder-slate-500 ${
                errors.email ? 'border-red-400 bg-red-50' : 'border-slate-400 hover:border-indigo-400'
              }`}
              placeholder="juan@ejemplo.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">Curso de Interés</label>
            <div className="relative">
              <select
                {...register('course_of_interest')}
                className={`w-full px-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900 ${
                  errors.course_of_interest ? 'border-red-400 bg-red-50' : 'border-slate-400 hover:border-indigo-400'
                }`}
              >
                <option value="">Selecciona una opción...</option>
                <option value="Excel Avanzado">Excel Avanzado</option>
                <option value="Gestión Pública">Gestión Pública</option>
                <option value="SIAF - SIGA">SIAF - SIGA</option>
                <option value="Recursos Humanos">Recursos Humanos</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
            {errors.course_of_interest && <p className="mt-1 text-xs text-red-500 font-medium">{errors.course_of_interest.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">Mensaje <span className="text-slate-500 font-normal">(Opcional)</span></label>
            <textarea
              {...register('message')}
              rows={3}
              className="w-full px-4 py-2 border border-slate-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-indigo-400 text-slate-900 placeholder-slate-500"
              placeholder="¿Tienen horarios nocturnos?"
            ></textarea>
          </div>

          {/* Honeypot Field - Invisible to humans */}
          <div className="opacity-0 absolute top-0 left-0 h-0 w-0 overflow-hidden -z-10">
            <label htmlFor="_honey">Please leave this field blank</label>
            <input
              type="text"
              id="_honey"
              name="_honey"
              autoComplete="off"
              tabIndex={-1}
              {...register('_honey' as any)}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 ${
              isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Procesando...
              </span>
            ) : 'Registrar Interés'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;

