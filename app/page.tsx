'use client';

import { useState, useEffect, useCallback } from 'react';

interface Service {
  id: number;
  name: string;
  price: number;
  duration: number;
}

interface Appointment {
  id: number;
  clientName: string;
  clientPhone: string;
  date: string;
  time: string;
  status: string;
  serviceId: number;
  service?: Service;
}

export default function Home() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [loading, setLoading] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const fetchAppointments = useCallback(async () => {
    try {
      const response = await fetch(`${apiUrl}/api/appointments`);
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
      }
    } catch (error) {
      console.error('Erro ao buscar agendamentos:', error);
    }
  }, [apiUrl]);

  useEffect(() => {
    // Busca os agendamentos
    fetch(`${apiUrl}/api/appointments`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setAppointments(data))
      .catch((error) => console.error('Erro ao buscar agendamentos:', error));

    // Busca os serviços cadastrados para preencher o menu
    fetch(`${apiUrl}/api/services`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setServices(data))
      .catch((error) => console.error('Erro ao buscar serviços:', error));
  }, [apiUrl]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceId) {
      alert('Por favor, selecione um serviço.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${apiUrl}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName,
          clientPhone,
          date,
          time,
          serviceId: Number(serviceId),
        }),
      });

      if (response.ok) {
        setClientName('');
        setClientPhone('');
        setDate('');
        setTime('');
        setServiceId('');
        fetchAppointments();
        alert('Agendamento realizado com sucesso!');
      } else {
        alert('Erro ao salvar agendamento.');
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      alert('Não foi possível conectar ao servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 p-6 md:p-12 text-zinc-800">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-pink-600">AgendaPro</h1>
          <p className="text-zinc-500">Agendamento online rápido e prático</p>
        </header>

        {/* Formulário de Agendamento */}
        <form onSubmit={handleBook} className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 space-y-4">
          <h2 className="text-xl font-semibold text-zinc-800">Marcar Horário</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Seu Nome</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full p-2.5 border border-zinc-300 rounded-lg focus:outline-none focus:border-pink-500"
                placeholder="Ex: Ana Souza"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">WhatsApp / Telefone</label>
              <input
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="w-full p-2.5 border border-zinc-300 rounded-lg focus:outline-none focus:border-pink-500"
                placeholder="Ex: (11) 99999-9999"
              />
            </div>
          </div>

          {/* Menu de Seleção de Serviços */}
          <div>
            <label className="block text-sm font-medium mb-1">Serviço Desejado</label>
            <select
              required
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full p-2.5 border border-zinc-300 rounded-lg bg-white focus:outline-none focus:border-pink-500"
            >
              <option value="">Selecione o serviço...</option>
              {services.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {srv.name} — R$ {Number(srv.price).toFixed(2)} ({srv.duration} min)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Data</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2.5 border border-zinc-300 rounded-lg focus:outline-none focus:border-pink-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Horário</label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-2.5 border border-zinc-300 rounded-lg focus:outline-none focus:border-pink-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition disabled:opacity-50"
          >
            {loading ? 'Confirmando...' : 'Confirmar Agendamento'}
          </button>
        </form>

        {/* Lista de Agendamentos */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 space-y-4">
          <h2 className="text-xl font-semibold text-zinc-800">Horários Agendados</h2>
          {appointments.length === 0 ? (
            <p className="text-zinc-500 text-sm">Nenhum agendamento registrado ainda.</p>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {appointments.map((item) => (
                <li key={item.id} className="py-3 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-zinc-800">{item.clientName}</p>
                    <p className="text-sm text-zinc-500">
                      {item.date} às {item.time} • {item.service?.name || `Serviço #${item.serviceId}`}
                    </p>
                  </div>
                  <span className="text-xs font-medium bg-pink-100 text-pink-700 px-2.5 py-1 rounded-full">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}