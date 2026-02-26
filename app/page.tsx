"use client";
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const HomePage: React.FC = () => {
  const router = useRouter();
  const today = new Date().toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.dashboard-card');
    function onMouseMove(this: HTMLElement, e: MouseEvent) {
      const rect = this.getBoundingClientRect();
      this.style.setProperty('--x', `${e.clientX - rect.left}px`);
      this.style.setProperty('--y', `${e.clientY - rect.top}px`);
    }
    cards.forEach(card => card.addEventListener('mousemove', onMouseMove));
    return () => cards.forEach(card => card.removeEventListener('mousemove', onMouseMove));
  }, []);

  const cardData = [
    {
      phase: 'PHASE 01',
      theme: 'step-1-theme',
      icon: 'bi-file-earmark-medical',
      title: 'Service Report',
      desc: 'Onsite diagnosis, initial equipment check and troubleshooting.',
      actionText: 'Create Report',
      actionIcon: 'bi-arrow-right',
      href: '/service/service-report',
    },
    {
      phase: 'PHASE 02',
      theme: 'step-2-theme',
      icon: 'bi-cart-plus',
      title: 'Part Requisition',
      desc: 'Raise demand for required spare parts from central inventory.',
      actionText: 'Raise Demand',
      actionIcon: 'bi-plus-circle',
      href: '/service/replacement-request',
    },
    {
      phase: 'PHASE 03',
      theme: 'step-3-theme',
      icon: 'bi-box-seam',
      title: 'Part Issue',
      desc: 'Store voucher for items issued to engineer for field work.',
      actionText: 'Issue Voucher',
      actionIcon: 'bi-receipt',
      href: '/service/part-issue',
    },
    {
      phase: 'PHASE 04',
      theme: 'step-4-theme',
      icon: 'bi-patch-check',
      title: 'Final Handover',
      desc: 'Installation completion and customer acknowledgment.',
      actionText: 'Complete Job',
      actionIcon: 'bi-check2-all',
      href: '/service/part-replacement',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap mb-8 items-end justify-between">
          <div className="w-full md:w-8/12">
            <h6 className="text-blue-600 font-bold uppercase mb-2 tracking-widest text-sm">
              Agmatel Service Pro
            </h6>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-0">
              Hello, Engineer 👋
            </h1>
            <p className="text-gray-500 mt-2 text-lg">
              Manage your inventory and service flow efficiently.
            </p>
          </div>
          <div className="w-full md:w-4/12 md:text-right mt-4 md:mt-0">
            <div className="inline-flex items-center bg-white p-3 px-4 rounded-full shadow-sm border border-gray-200">
              <small className="font-bold text-gray-600">{today}</small>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cardData.map((c, idx) => (
            <div
              key={idx}
              className={`dashboard-card ${c.theme} p-6 rounded-3xl cursor-pointer flex flex-col`}
              onClick={() => router.push(c.href)}
            >
              <div className="step-badge">{c.phase}</div>
              <div className="icon-wrapper mb-4">
                <i className={`bi ${c.icon}`}></i>
              </div>
              <h3 className="card-title mb-2">{c.title}</h3>
              <p className="card-desc mb-6 flex-grow">{c.desc}</p>
              <button className="btn-action w-full flex items-center justify-center gap-2 hover:opacity-90">
                {c.actionText} <i className={`bi ${c.actionIcon}`}></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default HomePage;