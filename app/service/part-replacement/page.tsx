'use client';

import React, { useEffect, useRef, useState } from 'react';

const PartReplacementPage = () => {
  const captureRef = useRef<HTMLDivElement>(null);
  const [refNo, setRefNo] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  
  const [clientName, setClientName] = useState('');
  const [serviceRef, setServiceRef] = useState('');
  const [model, setModel] = useState('');
  const [serial, setSerial] = useState('');
  const [rows, setRows] = useState([{ desc: '', oldPn: '', oldSn: '', newPn: '', newSn: '' }]);

  useEffect(() => { generateDetails(); }, []);

  const generateDetails = () => {
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    setRefNo('AGM-REP-' + datePart + '-' + randomPart);
    setCurrentDate(new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
  };

  const resetForm = () => {
    setClientName(''); setServiceRef(''); setModel(''); setSerial('');
    setRows([{ desc: '', oldPn: '', oldSn: '', newPn: '', newSn: '' }]);
    generateDetails();
  };

  const handleExport = async (type: 'pdf' | 'whatsapp') => {
    const { default: html2canvas } = await import('html2canvas');
    const { jsPDF } = await import('jspdf');
    const source = captureRef.current;
    if (!source) return;

    const clone = source.cloneNode(true) as HTMLDivElement;
    clone.style.width = '210mm';
    clone.style.position = 'fixed'; clone.style.left = '-9999px';
    clone.style.padding = '40px'; clone.style.backgroundColor = '#ffffff';
    document.body.appendChild(clone);

    const originalInputs = source.querySelectorAll('input, textarea');
    const clonedInputs = clone.querySelectorAll('input, textarea');
    clonedInputs.forEach((input, i) => {
      const val = (originalInputs[i] as HTMLInputElement).value || ' ';
      const div = document.createElement('div');
      div.innerText = val; div.style.fontSize = '12px'; div.style.fontWeight = 'bold';
      input.parentNode?.replaceChild(div, input);
    });

    clone.querySelectorAll('.no-print').forEach(el => el.remove());
    const canvas = await html2canvas(clone, { scale: 3, useCORS: true });
    document.body.removeChild(clone);

    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(canvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 210, (canvas.height * 210) / canvas.width);
    
    if (type === 'pdf') {
      pdf.save(`${refNo}.pdf`);
      resetForm(); // Auto Clear
    } else {
      const blob = pdf.output('blob');
      const file = new File([blob], `${refNo}.pdf`, { type: 'application/pdf' });
      if (navigator.share) {
        await navigator.share({ files: [file], title: 'Replacement Report' });
        resetForm(); // Auto Clear
      }
    }
  };

  return (
    <div style={{ backgroundColor: '#f4f7fa', minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto 20px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button onClick={() => handleExport('pdf')} style={{ background: '#1e40af', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>📥 Download PDF</button>
        <button onClick={() => handleExport('whatsapp')} style={{ background: '#16a34a', color: 'white', padding: '12px 25px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>💬 WhatsApp Share</button>
      </div>

      <div ref={captureRef} style={{ backgroundColor: 'white', maxWidth: '900px', margin: '0 auto', padding: '40px', border: '1px solid #e2e8f0' }}>
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <h2 style={{ color: '#1e40af', margin: 0, fontSize: '28px', textTransform: 'uppercase' }}>Part-Replacement Report</h2>
          <div style={{ height: '3px', width: '60px', background: '#1e40af', margin: '10px auto' }}></div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
          <div><h3>AGMATEL INDIA PRIVATE LIMITED</h3><p style={{ fontSize: '11px', color: '#666' }}>E-366, Nirman Vihar, Delhi</p></div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#ef4444', fontWeight: '900' }}>REF: {refNo}</div>
            <div style={{ fontSize: '12px' }}>Date: {currentDate}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: '#eee', border: '1px solid #eee', marginBottom: '25px' }}>
          <div style={{ background: 'white', padding: '10px' }}><label style={{ fontSize: '9px', color: '#1e40af', fontWeight: 'bold' }}>CUSTOMER</label><input value={clientName} onChange={e => setClientName(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 'bold' }} /></div>
          <div style={{ background: 'white', padding: '10px' }}><label style={{ fontSize: '9px', color: '#1e40af', fontWeight: 'bold' }}>SERVICE REF</label><input value={serviceRef} onChange={e => setServiceRef(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 'bold' }} /></div>
          <div style={{ background: 'white', padding: '10px' }}><label style={{ fontSize: '9px', color: '#1e40af', fontWeight: 'bold' }}>MODEL</label><input value={model} onChange={e => setModel(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 'bold' }} /></div>
          <div style={{ background: 'white', padding: '10px' }}><label style={{ fontSize: '9px', color: '#1e40af', fontWeight: 'bold' }}>SERIAL NO</label><input value={serial} onChange={e => setSerial(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 'bold' }} /></div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '25px' }}>
          <thead>
            <tr style={{ background: '#1e40af', color: 'white' }}>
              <th style={{ border: '1px solid #1e40af', padding: '8px' }}>SN</th>
              <th style={{ border: '1px solid #1e40af', padding: '8px' }}>DESCRIPTION</th>
              <th style={{ border: '1px solid #1e40af', padding: '8px', background: '#dc2626' }}>OLD P/N</th>
              <th style={{ border: '1px solid #1e40af', padding: '8px', background: '#dc2626' }}>OLD S/N</th>
              <th style={{ border: '1px solid #1e40af', padding: '8px', background: '#16a34a' }}>NEW P/N</th>
              <th style={{ border: '1px solid #1e40af', padding: '8px', background: '#16a34a' }}>NEW S/N</th>
              <th className="no-print" style={{ border: '1px solid #1e40af' }}>+</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx}>
                <td style={{ border: '1px solid #eee', textAlign: 'center' }}>{idx + 1}</td>
                <td><input value={row.desc} onChange={e => { const n = [...rows]; n[idx].desc = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '5px' }} /></td>
                <td><input value={row.oldPn} onChange={e => { const n = [...rows]; n[idx].oldPn = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '5px' }} /></td>
                <td><input value={row.oldSn} onChange={e => { const n = [...rows]; n[idx].oldSn = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '5px' }} /></td>
                <td><input value={row.newPn} onChange={e => { const n = [...rows]; n[idx].newPn = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '5px' }} /></td>
                <td><input value={row.newSn} onChange={e => { const n = [...rows]; n[idx].newSn = e.target.value; setRows(n); }} style={{ width: '100%', border: 'none', padding: '5px' }} /></td>
                <td className="no-print" style={{ textAlign: 'center' }}>
                  {idx === 0 ? <button onClick={() => setRows([...rows, { desc: '', oldPn: '', oldSn: '', newPn: '', newSn: '' }])} style={{ color: 'green', border: 'none', background: 'none' }}>+</button> : <button onClick={() => setRows(rows.filter((_, i) => i !== idx))} style={{ color: 'red', border: 'none', background: 'none' }}>×</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '60px' }}>
          <div style={{ borderTop: '2px solid #000', width: '220px', textAlign: 'center', fontWeight: 'bold', paddingTop: '5px' }}>Engineer Signature</div>
          <div style={{ borderTop: '2px solid #000', width: '220px', textAlign: 'center', fontWeight: 'bold', paddingTop: '5px' }}>Customer Acknowledgment</div>
        </div>
      </div>
    </div>
  );
};

export default PartReplacementPage;