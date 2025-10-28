'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
const CotizadorSelector = () => {
  // Lista de cotizadores
  const cotizadores = [
    { id: 2, nombre: 'Cotizador de Hogar', url: '/multicotizador/hogar' },
    { id: 3, nombre: 'Cotizador de Caución', url: '/multicotizador/caucion' },
    { id: 4, nombre: 'Cotizador de Mascotas', url: '/multicotizador/mascotas' },
  ];

  const [seleccionado, setSeleccionado] = useState<number | null>(null);

  const seleccionarCotizador = (id: number) => {
    setSeleccionado(id);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Selecciona un Cotizador</h2>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {cotizadores.map((cotizador) => (
          <Link
            key={cotizador.id}
            onClick={() => seleccionarCotizador(cotizador.id)}
            href = {cotizador.url}
            style={{
              padding: '10px 20px',
              backgroundColor:
                seleccionado === cotizador.id ? '#4CAF50' : '#f0f0f0',
              color: seleccionado === cotizador.id ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '5px',
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
          >
            <p className="hidden md:block">{cotizador.nombre}</p>

        </Link>
        ))}
      </div>
    </div>
  );
};

export default CotizadorSelector;
