'use client';

import React, { useEffect, useState } from 'react';
import axiosInstance from '@/lib/axios';
import { Lead } from '@/types/models';

const AdminPage = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get('/leads');
      setLeads(response.data.data || response.data);
    } catch (err: any) {
      setError('Error al cargar los prospectos.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    const previousLeads = [...leads];
    setLeads(leads.map(lead => lead.id === id ? { ...lead, status: newStatus as any } : lead));

    try {
        await axiosInstance.patch(`/leads/${id}`, { status: newStatus });
    } catch (error) {
        setLeads(previousLeads);
        alert('No se pudo actualizar el estado');
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const getStatusColorClass = (status: string) => {
    const styles: Record<string, string> = {
      new: 'bg-blue-50 text-blue-700 border-blue-200',
      contacted: 'bg-amber-50 text-amber-700 border-amber-200',
      closed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      lost: 'bg-rose-50 text-rose-700 border-rose-200',
    };
    return styles[status] || styles.new;
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
             <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Panel de Prospectos</h1>
             <p className="mt-1 text-sm text-slate-500">Gestiona las solicitudes recibidas desde la web.</p>
          </div>
          
          <button 
            onClick={fetchLeads}
            className="inline-flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-colors"
          >
            <svg className={`-ml-1 mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Actualizar
          </button>
        </div>

        {loading && leads.length === 0 ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : error ? (
          <div className="rounded-md bg-red-50 p-4 border border-red-200">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error de conexión</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-slate-200">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                    <tr>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Nombre / Contacto</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Curso de Interés</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Mensaje</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Registrado</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                    {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg">
                                    {lead.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="ml-4">
                                    <div className="text-sm font-semibold text-slate-900">{lead.name}</div>
                                    <div className="text-sm text-slate-500">{lead.phone}</div>
                                    {lead.email && <div className="text-xs text-slate-400">{lead.email}</div>}
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                           {lead.course_of_interest}
                        </td>
                         <td className="px-6 py-4">
                            <div className="text-sm text-slate-600 max-w-xs truncate" title={lead.message}>
                                {lead.message || <span className="text-slate-400 italic">Sin mensaje</span>}
                            </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <select
                                value={lead.status}
                                onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                                className={`text-xs font-semibold rounded-full px-3 py-1 border cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 ${getStatusColorClass(lead.status)}`}
                            >
                                <option value="new">NUEVO</option>
                                <option value="contacted">CONTACTADO</option>
                                <option value="closed">CERRADO</option>
                                <option value="lost">PERDIDO</option>
                            </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {new Date(lead.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' })}
                        </td>
                    </tr>
                    ))}
                    {leads.length === 0 && (
                    <tr>
                        <td colSpan={5} className="px-6 py-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-slate-900">No hay prospectos</h3>
                            <p className="mt-1 text-sm text-slate-500">Aún no se han registrado solicitudes.</p>
                        </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;