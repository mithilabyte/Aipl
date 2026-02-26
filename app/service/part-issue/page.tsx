'use client';

import React, { useEffect, useRef, useState } from 'react';

const PartIssuePage = () => {
  const captureRef = useRef<HTMLDivElement>(null);
  const [vNo, setVNo] = useState<string>('');
  const [vDate, setVDate] = useState<string>('');
  const [genAt, setGenAt] = useState<string>('');
  
  const [engineerName, setEngineerName] = useState<string>('');
  const [employeeId, setEmployeeId] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [serviceRef, setServiceRef] = useState<string>('');
  const [items, setItems] = useState([{ desc: '', code: '', qty: 1 }]);

  useEffect(() => { generateVoucherDetails(); }, []);

  const generateVoucherDetails = () => {
    const d = new Date();
    const dStr = d.toISOString().slice(2, 10).replace(/-/g, '');
    const r = Math.random().toString(36).substring(2, 5).toUpperCase();
    setVNo(`PIV-${dStr}-${r}`);
    setVDate(d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
    setGenAt(d.toLocaleString());
  };

  const addItem = () => setItems([...items, { desc: '', code: '', qty: 1 }]);
  const removeItem = (idx: number) => setItems(items.filter((_, i) => i !== idx));
  const updateItem = (idx: number, field: string, val: any) => {
    const newItems = [...items];
    (newItems[idx] as any)[field] = val;
    setItems(newItems);
  };

  const resetForm = () => {
    setEngineerName(''); setEmployeeId(''); setClientName(''); setServiceRef('');
    setItems([{ desc: '', code: '', qty: 1 }]);
    generateVoucherDetails();
  };

  const generateProPdf = async () => {
    const { default: html2canvas } = await import('html2canvas');
    const { jsPDF } = await import('jspdf');
    const source = captureRef.current;
    if (!source) return null;

    const clone = source.cloneNode(true) as HTMLDivElement;
    clone.style.width = '210mm';
    clone.style.position = 'fixed';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.padding = '40px';
    clone.style.backgroundColor = '#ffffff';
    document.body.appendChild(clone);

    const originalInputs = source.querySelectorAll('input');
    const clonedInputs = clone.querySelectorAll('input');
    clonedInputs.forEach((input, i) => {
      const val = originalInputs[i].value || ' ';
      const span = document.createElement('div');
      span.style.fontSize = '12px';
      span.style.fontWeight = '700';
      span.innerText = val;
      input.parentNode?.replaceChild(span, input);
    });

    clone.querySelectorAll('.no-print').forEach(el => el.remove());
    const canvas = await html2canvas(clone, { scale: 3, useCORS: true });
    document.body.removeChild(clone);

    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(canvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 210, (canvas.height * 210) / canvas.width);
    return pdf;
  };

  const handleDownload = async () => {
    const pdf = await generateProPdf();
    if (pdf) {
      pdf.save(`${vNo}.pdf`);
      setTimeout(resetForm, 1500); // Auto Reset after download
    }
  };

  const handleWhatsappShare = async () => {
    const pdf = await generateProPdf();
    if (!pdf) return;
    const blob = pdf.output('blob');
    const file = new File([blob], `${vNo}.pdf`, { type: 'application/pdf' });
    
    if (navigator.share) {
      try {
        await navigator.share({ files: [file], title: 'Part Issue Voucher' });
        setTimeout(resetForm, 2000); // Auto Reset after share
      } catch (err) { console.error("Share failed", err); }
    } else {
      alert("Mobile device required for direct WhatsApp sharing.");
    }
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '30px 10px', fontFamily: '"Inter", sans-serif' }}>
      
      {/* PRO ACTION BUTTONS */}
      <div style={{ maxWidth: '850px', margin: '0 auto 25px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button onClick={handleDownload} style={{ background: '#1e40af', color: 'white', padding: '14px 28px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(30, 64, 175, 0.2)' }}>
          💾 Download PDF
        </button>
        <button onClick={handleWhatsappShare} style={{ background: '#16a34a', color: 'white', padding: '14px 28px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(22, 163, 74, 0.2)' }}>
          💬 Share on WhatsApp
        </button>
        <button onClick={resetForm} style={{ background: '#64748b', color: 'white', padding: '14px 28px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
          🔄 Clear Form
        </button>
      </div>

      <div ref={captureRef} style={{ backgroundColor: 'white', maxWidth: '850px', margin: '0 auto', padding: '50px', borderRadius: '4px', boxShadow: '0 0 40px rgba(0,0,0,0.05)', position: 'relative', border: '1px solid #e2e8f0' }}>
        
        {/* HEADER BLOCK */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px', alignItems: 'flex-start', borderBottom: '2px solid #1e40af', paddingBottom: '20px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '900', color: '#1e40af', letterSpacing: '-0.5px' }}>AGMATEL</h1>
            <p style={{ margin: '2px 0', fontSize: '12px', fontWeight: '700', color: '#64748b' }}>INDIA PRIVATE LIMITED</p>
            <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#94a3b8', lineHeight: '1.4' }}>Inventory Control & Spare Parts Division<br/>Delhi-110092 | service@agmatel.com</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ backgroundColor: '#1e40af', color: 'white', padding: '5px 15px', borderRadius: '4px', fontSize: '14px', fontWeight: 'bold', marginBottom: '10px' }}>PART ISSUE VOUCHER</div>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#94a3b8' }}>REF NUMBER</div>
            <div style={{ fontSize: '18px', fontWeight: '900', color: '#ef4444' }}>{vNo}</div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#1e293b' }}>Date: {vDate}</div>
          </div>
        </div>

        {/* INPUT GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 40px', marginBottom: '40px' }}>
          {[
            { label: 'SERVICE ENGINEER', val: engineerName, set: setEngineerName, ph: 'Name of Engineer' },
            { label: 'EMPLOYEE CODE', val: employeeId, set: setEmployeeId, ph: 'AG-XXXX' },
            { label: 'CLIENT / ORGANIZATION', val: clientName, set: setClientName, ph: 'Organization Name' },
            { label: 'SERVICE REF (SR NO)', val: serviceRef, set: setServiceRef, ph: 'AGM-SR-XXXXX' }
          ].map((field, i) => (
            <div key={i} style={{ borderBottom: '1px solid #e2e8f0', padding: '5px 0' }}>
              <label style={{ fontSize: '10px', fontWeight: '800', color: '#1e40af', display: 'block', marginBottom: '4px', textTransform: 'uppercase' }}>{field.label}</label>
              <input value={field.val} onChange={e => field.set(e.target.value)} placeholder={field.ph} style={{ width: '100%', border: 'none', outline: 'none', fontSize: '14px', fontWeight: '700', color: '#1e293b' }} />
            </div>
          ))}
        </div>

        {/* TABLE SECTION */}
        <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', marginBottom: '30px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1e40af', color: 'white' }}>
                <th style={{ padding: '12px', fontSize: '11px', width: '40px' }}>#</th>
                <th style={{ padding: '12px', fontSize: '11px', textAlign: 'left' }}>ITEM DESCRIPTION / SPARE PART NAME</th>
                <th style={{ padding: '12px', fontSize: '11px', width: '180px' }}>PART CODE / SKU</th>
                <th style={{ padding: '12px', fontSize: '11px', width: '70px' }}>QTY</th>
                <th style={{ padding: '12px', fontSize: '11px', width: '50px' }} className="no-print">ACT</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                  <td style={{ padding: '10px', textAlign: 'center', borderBottom: '1px solid #f1f5f9', fontWeight: 'bold', color: '#94a3b8', fontSize: '12px' }}>{idx + 1}</td>
                  <td style={{ padding: '0', borderBottom: '1px solid #f1f5f9', borderRight: '1px solid #f1f5f9' }}>
                    <input value={item.desc} onChange={e => updateItem(idx, 'desc', e.target.value)} placeholder="Part Name..." style={{ width: '100%', border: 'none', padding: '12px', outline: 'none', fontSize: '13px', background: 'transparent', fontWeight: '600' }} />
                  </td>
                  <td style={{ padding: '0', borderBottom: '1px solid #f1f5f9', borderRight: '1px solid #f1f5f9' }}>
                    <input value={item.code} onChange={e => updateItem(idx, 'code', e.target.value)} placeholder="SKU-XXX" style={{ width: '100%', border: 'none', padding: '12px', outline: 'none', fontSize: '13px', textAlign: 'center', fontWeight: '600' }} />
                  </td>
                  <td style={{ padding: '0', borderBottom: '1px solid #f1f5f9', borderRight: '1px solid #f1f5f9' }}>
                    <input type="number" value={item.qty} onChange={e => updateItem(idx, 'qty', e.target.value)} style={{ width: '100%', border: 'none', padding: '12px', outline: 'none', textAlign: 'center', fontWeight: '800', fontSize: '14px', color: '#1e40af' }} />
                  </td>
                  <td style={{ padding: '10px', borderBottom: '1px solid #f1f5f9', textAlign: 'center' }} className="no-print">
                    {idx === items.length - 1 ? 
                      <button onClick={addItem} style={{ color: '#16a34a', border: '1px solid #16a34a', background: '#f0fdf4', borderRadius: '4px', cursor: 'pointer', width: '26px', height: '26px', fontWeight: 'bold' }}>+</button> :
                      <button onClick={() => removeItem(idx)} style={{ color: '#ef4444', border: '1px solid #ef4444', background: '#fef2f2', borderRadius: '4px', cursor: 'pointer', width: '26px', height: '26px', fontWeight: 'bold' }}>×</button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ACKNOWLEDGEMENT BOX */}
        <div style={{ padding: '20px', background: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '50px' }}>
          <div style={{ fontSize: '10px', fontWeight: '900', color: '#1e40af', marginBottom: '8px', textTransform: 'uppercase' }}>Engineer Declaration:</div>
          <p style={{ margin: 0, fontSize: '12px', color: '#475569', lineHeight: '1.5', fontWeight: '500' }}>
            I hereby acknowledge the receipt of the above-mentioned parts. I take full responsibility for the safety of these parts and commit to returning the defective/unused parts to the store within the stipulated timeline.
          </p>
        </div>

        {/* SIGNATURES */}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', width: '220px' }}>
            <div style={{ borderTop: '2px solid #1e293b', paddingTop: '10px', fontSize: '12px', fontWeight: '800', color: '#1e293b' }}>Store In-charge</div>
            <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '4px' }}>Authorized Signatory</div>
          </div>
          <div style={{ textAlign: 'center', width: '220px' }}>
            <div style={{ borderTop: '2px solid #1e293b', paddingTop: '10px', fontSize: '12px', fontWeight: '800', color: '#1e293b' }}>Receiver Signature</div>
            <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '4px' }}>Engineer Acknowledgement</div>
          </div>
        </div>

        {/* FOOTER */}
        <div style={{ textAlign: 'center', marginTop: '60px', fontSize: '10px', color: '#cbd5e1', borderTop: '1px solid #f1f5f9', paddingTop: '20px' }}>
          AGMATEL INVENTORY CONTROL SYSTEM | THIS IS A COMPUTER GENERATED DOCUMENT
        </div>
      </div>
    </div>
  );
};

export default PartIssuePage;