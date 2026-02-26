'use client';

import React, { useEffect, useRef, useState } from 'react';

const ReplacementRequestPage = () => {
  const captureRef = useRef<HTMLDivElement>(null);
  const [refNo, setRefNo] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  
  // Form State
  const [client, setClient] = useState('');
  const [serviceRef, setServiceRef] = useState('');
  const [model, setModel] = useState('');
  const [serial, setSerial] = useState('');
  const [rows, setRows] = useState([{ desc: '', oldPn: '', oldSn: '', fault: '' }]);

  useEffect(() => { generateDetails(); }, []);

  const generateDetails = () => {
    const dStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const r = Math.random().toString(36).substring(2, 6).toUpperCase();
    setRefNo(`AGM-REQ-${dStr}-${r}`);
    setCurrentDate(new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
  };

  const triggerReset = () => {
    setClient(''); setServiceRef(''); setModel(''); setSerial('');
    setRows([{ desc: '', oldPn: '', oldSn: '', fault: '' }]);
    generateDetails();
  };

  const handleExport = async (type: 'pdf' | 'whatsapp') => {
    const { default: html2canvas } = await import('html2canvas');
    const { jsPDF } = await import('jspdf');
    const source = captureRef.current;
    if (!source) return;

    const clone = source.cloneNode(true) as HTMLDivElement;
    clone.style.width = '210mm'; clone.style.position = 'fixed'; clone.style.left = '-9999px';
    clone.style.padding = '40px'; clone.style.backgroundColor = '#ffffff';
    document.body.appendChild(clone);

    const originalInputs = source.querySelectorAll('input');
    const clonedInputs = clone.querySelectorAll('input');
    clonedInputs.forEach((input, i) => {
      const val = (originalInputs[i] as HTMLInputElement).value || ' ';
      const div = document.createElement('div');
      div.innerText = val; div.style.fontSize = '12px'; div.style.fontWeight = 'bold';
      input.parentNode?.replaceChild(div, input);
    });

    clone.querySelectorAll('.no-print').forEach(el => el.remove());
    const canvas = await html2canvas(clone, { scale: 3 });
    document.body.removeChild(clone);

    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(canvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 210, (canvas.height * 210) / canvas.width);
    
    if (type === 'pdf') {
      pdf.save(`${refNo}.pdf`);
      setTimeout(() => { triggerReset(); }, 1000);
    } else {
      const blob = pdf.output('blob');
      const file = new File([blob], `${refNo}.pdf`, { type: 'application/pdf' });
      if (navigator.share) { 
        await navigator.share({ files: [file], title: 'Part Replacement Request' }); 
        setTimeout(() => { triggerReset(); }, 1500);
      }
    }
  };

  return (
    <div style={{ backgroundColor: '#f4f7fa', minHeight: '100vh', padding: '20px', fontFamily: 'sans-serif' }}>
      {/* BUTTONS */}
      <div style={{ maxWidth: '950px', margin: '0 auto 20px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button onClick={() => handleExport('pdf')} style={{ background: '#1e40af', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>📥 Download PDF</button>
        <button onClick={() => handleExport('whatsapp')} style={{ background: '#16a34a', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>💬 WhatsApp Share</button>
      </div>

      <div ref={captureRef} style={{ backgroundColor: 'white', maxWidth: '950px', margin: '0 auto', padding: '50px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        
        {/* HEADER */}
        <div style={{ borderBottom: '2px solid #1e40af', paddingBottom: '20px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ color: '#1e40af', margin: 0, fontSize: '24px', letterSpacing: '1px' }}>AGMATEL INDIA PVT. LTD.</h1>
            <p style={{ margin: '5px 0', fontSize: '12px', color: '#64748b' }}>E-366, Nirman Vihar, New Delhi-110092</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ margin: 0, color: '#1e40af', fontSize: '18px' }}>PART REPLACEMENT REQUEST</h2>
            <div style={{ marginTop: '10px' }}>
              <span style={{ background: '#fef2f2', color: '#ef4444', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>REF: {refNo}</span>
              <p style={{ margin: '5px 0 0', fontSize: '12px', fontWeight: 'bold' }}>Date: {currentDate}</p>
            </div>
          </div>
        </div>

        {/* CUSTOMER & PRODUCT INFO */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
            <div style={{ background: '#f8fafc', padding: '8px 12px', fontSize: '11px', fontWeight: 'bold', color: '#1e40af', borderBottom: '1px solid #e2e8f0' }}>CUSTOMER DETAILS</div>
            <div style={{ padding: '12px' }}>
              <div style={{ marginBottom: '8px' }}><label style={{ fontSize: '10px', color: '#94a3b8' }}>CLIENT NAME</label><input value={client} onChange={e => setClient(e.target.value)} style={{ width: '100%', border: 'none', fontWeight: 'bold', outline: 'none', fontSize: '14px' }} placeholder="Enter Client Name" /></div>
              <div><label style={{ fontSize: '10px', color: '#94a3b8' }}>SERVICE REF / CALL ID</label><input value={serviceRef} onChange={e => setServiceRef(e.target.value)} style={{ width: '100%', border: 'none', fontWeight: 'bold', outline: 'none', fontSize: '14px' }} placeholder="Enter SR Number" /></div>
            </div>
          </div>
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
            <div style={{ background: '#f8fafc', padding: '8px 12px', fontSize: '11px', fontWeight: 'bold', color: '#1e40af', borderBottom: '1px solid #e2e8f0' }}>EQUIPMENT DETAILS</div>
            <div style={{ padding: '12px' }}>
              <div style={{ marginBottom: '8px' }}><label style={{ fontSize: '10px', color: '#94a3b8' }}>MODEL NUMBER</label><input value={model} onChange={e => setModel(e.target.value)} style={{ width: '100%', border: 'none', fontWeight: 'bold', outline: 'none', fontSize: '14px' }} placeholder="Enter Model" /></div>
              <div><label style={{ fontSize: '10px', color: '#94a3b8' }}>SERIAL NUMBER</label><input value={serial} onChange={e => setSerial(e.target.value)} style={{ width: '100%', border: 'none', fontWeight: 'bold', outline: 'none', fontSize: '14px' }} placeholder="Enter Serial" /></div>
            </div>
          </div>
        </div>

        {/* OLD PARTS TABLE */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ background: '#1e40af', color: 'white', padding: '10px 15px', borderRadius: '6px 6px 0 0', fontSize: '13px', fontWeight: 'bold' }}>FAULTY / OLD PART DETAILS</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e8f0' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', color: '#475569', fontSize: '11px' }}>
                <th style={{ border: '1px solid #e2e8f0', padding: '10px', width: '40px' }}>#</th>
                <th style={{ border: '1px solid #e2e8f0', padding: '10px', textAlign: 'left' }}>PART DESCRIPTION</th>
                <th style={{ border: '1px solid #e2e8f0', padding: '10px', width: '150px' }}>OLD P/N</th>
                <th style={{ border: '1px solid #e2e8f0', padding: '10px', width: '150px' }}>OLD S/N</th>
                <th style={{ border: '1px solid #e2e8f0', padding: '10px' }}>NATURE OF FAULT / PROBLEM</th>
                <th className="no-print" style={{ border: '1px solid #e2e8f0', width: '50px' }}>ACT</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ fontSize: '13px' }}>
                  <td style={{ border: '1px solid #e2e8f0', textAlign: 'center', fontWeight: 'bold', color: '#64748b' }}>{i + 1}</td>
                  <td style={{ border: '1px solid #e2e8f0' }}><input value={r.desc} onChange={e => { const n = [...rows]; n[i].desc = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '10px', outline: 'none' }} placeholder="e.g. Motherboard" /></td>
                  <td style={{ border: '1px solid #e2e8f0' }}><input value={r.oldPn} onChange={e => { const n = [...rows]; n[i].oldPn = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '10px', outline: 'none', textAlign: 'center' }} placeholder="P/N" /></td>
                  <td style={{ border: '1px solid #e2e8f0' }}><input value={r.oldSn} onChange={e => { const n = [...rows]; n[i].oldSn = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '10px', outline: 'none', textAlign: 'center' }} placeholder="S/N" /></td>
                  <td style={{ border: '1px solid #e2e8f0' }}><input value={r.fault} onChange={e => { const n = [...rows]; n[i].fault = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '10px', outline: 'none', color: '#dc2626', fontWeight: '500' }} placeholder="Describe the kharabi..." /></td>
                  <td className="no-print" style={{ border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    {i === 0 ? 
                      <button onClick={() => setRows([...rows, { desc: '', oldPn: '', oldSn: '', fault: '' }])} style={{ color: '#16a34a', fontSize: '20px', border: 'none', background: 'none', cursor: 'pointer' }}>+</button> : 
                      <button onClick={() => setRows(rows.filter((_, idx) => idx !== i))} style={{ color: '#ef4444', fontSize: '20px', border: 'none', background: 'none', cursor: 'pointer' }}>×</button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SIGNATURE SECTION */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '100px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ borderTop: '2px solid #1e40af', width: '220px', marginBottom: '10px' }}></div>
            <p style={{ margin: 0, fontSize: '13px', fontWeight: 'bold', color: '#1e40af' }}>Service Engineer Signature</p>
            <p style={{ margin: 0, fontSize: '10px', color: '#94a3b8' }}>(Agmatel India Pvt. Ltd.)</p>
          </div>
        </div>

        <div style={{ marginTop: '50px', textAlign: 'center', fontSize: '10px', color: '#cbd5e1', borderTop: '1px dashed #e2e8f0', paddingTop: '10px' }}>
          This is an electronically generated replacement request for internal Agmatel service process.
        </div>
      </div>
    </div>
  );
};

export default ReplacementRequestPage;