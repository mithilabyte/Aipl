'use client';

import React, { useEffect, useRef, useState } from 'react';

const callTypeOptions = [
  { id: 'hw', label: 'Hardware' },
  { id: 'sw', label: 'Software' },
  { id: 'nw', label: 'Network' },
];
const callStatusOptions = [
  { id: 'res', label: 'Resolved' },
  { id: 'pen', label: 'Pending' },
];

const ServiceReportPage = () => {
  const printableRef = useRef<HTMLDivElement>(null);
  const [randomRef, setRandomRef] = useState<string>('');

  const [clientName, setClientName] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [reportDate, setReportDate] = useState('');
  const [referenceNo, setReferenceNo] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [timeLog, setTimeLog] = useState({
    receivedDate: '', receivedTime: '',
    arrivalDate: '', arrivalTime: '',
    finishedDate: '', finishedTime: '',
  });
  const [modelNumber, setModelNumber] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [problemDescription, setProblemDescription] = useState('Initial diagnosis...');
  const [resolutionAction, setResolutionAction] = useState('Steps taken...');
  const [callType, setCallType] = useState<'hw' | 'sw' | 'nw'>('hw');
  const [callStatus, setCallStatus] = useState<'res' | 'pen'>('res');
  const [engineerRemarks, setEngineerRemarks] = useState('');
  const [equipment, setEquipment] = useState<string[]>([]);

  useEffect(() => { createNewRef(); }, []);

  const createNewRef = () => {
    const ref = 'AG-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    setRandomRef(ref);
    setReportDate(new Date().toISOString().substr(0, 10));
  };

  const handleEquipChange = (label: string) => {
    setEquipment(prev => prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]);
  };

  const resetForm = () => {
    setClientName(''); setClientAddress(''); setReferenceNo(''); setContactPerson(''); setEquipment([]);
    setTimeLog({ receivedDate: '', receivedTime: '', arrivalDate: '', arrivalTime: '', finishedDate: '', finishedTime: '' });
    setModelNumber(''); setSerialNumber(''); setProblemDescription('Initial diagnosis...');
    setResolutionAction('Steps taken...'); setCallType('hw'); setCallStatus('res'); setEngineerRemarks('');
    createNewRef();
  };

  const makePrintCopy = (): HTMLDivElement | null => {
    const source = printableRef.current;
    if (!source) return null;
    const copy = source.cloneNode(true) as HTMLDivElement;
    copy.style.position = 'fixed';
    copy.style.left = '-9999px';
    copy.style.width = '210mm';
    copy.style.backgroundColor = 'white';

    const originalInputs = source.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
    const copiedInputs = copy.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');

    copiedInputs.forEach((el, index) => {
      const original = originalInputs[index];
      const parent = el.parentNode;
      if (!parent) return;
      const val = document.createElement('div');
      val.style.fontSize = '12px';
      val.style.fontWeight = 'bold';
      val.style.minHeight = '18px';

      if (el.type === 'checkbox' || el.type === 'radio') {
        val.innerHTML = (original as HTMLInputElement).checked ? '<b>[X]</b>' : '[ ]';
        val.style.display = 'inline-block';
      } else {
        val.textContent = (original as HTMLInputElement).value || 'N/A';
        val.style.border = 'none'; 
      }
      parent.replaceChild(val, el);
    });
    return copy;
  };

  const generatePdf = async () => {
    const { default: html2canvas } = await import('html2canvas');
    const { jsPDF } = await import('jspdf');
    const printEl = makePrintCopy();
    if (!printEl) return null;
    document.body.appendChild(printEl);
    const canvas = await html2canvas(printEl, { scale: 3, useCORS: true });
    document.body.removeChild(printEl);
    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, (canvas.height * 210) / canvas.width);
    return pdf;
  };

  const downloadPdf = async () => {
    const pdf = await generatePdf();
    if (pdf) { pdf.save(randomRef + '.pdf'); resetForm(); }
  };

  const shareToWhatsapp = async () => {
    const pdf = await generatePdf();
    if (!pdf) return;
    const blob = pdf.output('blob');
    const file = new File([blob], randomRef + '.pdf', { type: 'application/pdf' });
    if (navigator.share) {
      try { await navigator.share({ files: [file], title: 'Service Report' }); resetForm(); }
      catch (err) { console.error(err); }
    } else { alert('Please use a mobile device for direct WhatsApp sharing.'); }
  };

  return (
    <div style={{ backgroundColor: '#f0f4f8', minHeight: '100vh', padding: '30px 10px', fontFamily: '"Inter", sans-serif' }}>
      
      {/* FLOATING ACTION BAR */}
      <div style={{ maxWidth: '900px', margin: '0 auto 25px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button onClick={downloadPdf} style={{ backgroundColor: '#1e40af', color: 'white', padding: '14px 28px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(30, 64, 175, 0.3)' }}>
          📥 Save PDF Report
        </button>
        <button onClick={shareToWhatsapp} style={{ backgroundColor: '#16a34a', color: 'white', padding: '14px 28px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(22, 163, 74, 0.3)' }}>
          💬 Share on WhatsApp
        </button>
      </div>

      <div ref={printableRef} style={{ backgroundColor: 'white', maxWidth: '900px', margin: '0 auto', padding: '50px', borderRadius: '2px', border: '1px solid #d1d5db', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', position: 'relative' }}>
        
        {/* HEADER SECTION */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '3px solid #1e3a8a', paddingBottom: '20px', marginBottom: '30px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px', color: '#1e3a8a', fontWeight: '900', letterSpacing: '-0.5px' }}>AGMATEL</h1>
            <p style={{ margin: '2px 0', fontSize: '11px', color: '#64748b', fontWeight: 'bold' }}>INDIA PRIVATE LIMITED</p>
            <p style={{ margin: '8px 0 0 0', fontSize: '10px', color: '#94a3b8', lineHeight: '1.4' }}>
              E-366, 2nd Floor, Nirman Vihar, Delhi-110092<br/>
              Toll Free: 1800-113-233 | service@agmatel.com
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '5px 15px', borderRadius: '4px', fontSize: '14px', fontWeight: 'bold' }}>FIELD SERVICE & INSTALLATION</div>
            <div style={{ color: '#ef4444', fontWeight: '800', fontSize: '16px', marginTop: '10px' }}>Ref No: {randomRef}</div>
            <div style={{ fontSize: '12px', color: '#1e293b', fontWeight: '700' }}>Date: {reportDate}</div>
          </div>
        </div>

        {/* CUSTOMER INFO BOX */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', marginBottom: '30px' }}>
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '15px' }}>
            <div style={{ fontSize: '10px', color: '#1e3a8a', fontWeight: '800', marginBottom: '10px', textTransform: 'uppercase' }}>Customer Details</div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ fontSize: '9px', color: '#94a3b8', display: 'block' }}>CLIENT NAME</label>
              <input value={clientName} onChange={(e) => setClientName(e.target.value)} style={{ width: '100%', border: 'none', borderBottom: '1px solid #f1f5f9', fontWeight: '700', outline: 'none', padding: '2px 0' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ fontSize: '9px', color: '#94a3b8', display: 'block' }}>SITE ADDRESS</label>
              <input value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} style={{ width: '100%', border: 'none', borderBottom: '1px solid #f1f5f9', fontWeight: '600', outline: 'none', padding: '2px 0' }} />
            </div>
          </div>

          <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '15px' }}>
            <div style={{ fontSize: '10px', color: '#1e3a8a', fontWeight: '800', marginBottom: '10px', textTransform: 'uppercase' }}>Reference Info</div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ fontSize: '9px', color: '#94a3b8', display: 'block' }}>DN / REFERENCE NO.</label>
              <input value={referenceNo} onChange={(e) => setReferenceNo(e.target.value)} style={{ width: '100%', border: 'none', borderBottom: '1px solid #f1f5f9', fontWeight: '700', outline: 'none', padding: '2px 0' }} />
            </div>
            <div>
              <label style={{ fontSize: '9px', color: '#94a3b8', display: 'block' }}>CONTACT PERSON</label>
              <input value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} style={{ width: '100%', border: 'none', borderBottom: '1px solid #f1f5f9', fontWeight: '700', outline: 'none', padding: '2px 0' }} />
            </div>
          </div>
        </div>

        {/* CONFIG & TIME SECTION */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', marginBottom: '30px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '15px', borderRadius: '8px' }}>
            <div style={{ fontSize: '11px', fontWeight: '800', color: '#1e3a8a', marginBottom: '15px', borderBottom: '1px solid #e2e8f0', paddingBottom: '5px' }}>EQUIPMENT CHECKLIST</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {['Blade Server', 'Workstation', 'Desktop', 'Laptop', 'Projector', 'UPS', 'iMac', 'iPad'].map((label) => (
                <label key={label} style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#334155' }}>
                  <input type="checkbox" checked={equipment.includes(label)} onChange={() => handleEquipChange(label)} style={{ accentColor: '#1e3a8a' }} /> {label}
                </label>
              ))}
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
            <thead>
              <tr style={{ backgroundColor: '#1e3a8a', color: 'white' }}>
                <th style={{ border: '1px solid #1e3a8a', padding: '8px', textAlign: 'left' }}>TIMELINE</th>
                <th style={{ border: '1px solid #1e3a8a', padding: '8px' }}>DATE</th>
                <th style={{ border: '1px solid #1e3a8a', padding: '8px' }}>TIME</th>
              </tr>
            </thead>
            <tbody>
              {[['Call Received', 'receivedDate', 'receivedTime'], ['Engineer Arrival', 'arrivalDate', 'arrivalTime'], ['Work Finished', 'finishedDate', 'finishedTime']].map(([evt, dK, tK]) => (
                <tr key={evt}>
                  <td style={{ border: '1px solid #e2e8f0', padding: '8px', fontWeight: '700', color: '#475569' }}>{evt}</td>
                  <td style={{ border: '1px solid #e2e8f0', padding: '2px' }}><input type="date" value={(timeLog as any)[dK]} onChange={(e) => setTimeLog(p => ({ ...p, [dK]: e.target.value }))} style={{ border: 'none', width: '100%', fontSize: '10px', textAlign: 'center', outline: 'none' }} /></td>
                  <td style={{ border: '1px solid #e2e8f0', padding: '2px' }}><input type="time" value={(timeLog as any)[tK]} onChange={(e) => setTimeLog(p => ({ ...p, [tK]: e.target.value }))} style={{ border: 'none', width: '100%', fontSize: '10px', textAlign: 'center', outline: 'none' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SYSTEM DETAILS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px', backgroundColor: '#f1f5f9', padding: '15px', borderRadius: '8px' }}>
          <div>
            <label style={{ fontSize: '10px', fontWeight: '800', color: '#1e3a8a' }}>SYSTEM MODEL NUMBER</label>
            <input value={modelNumber} onChange={e => setModelNumber(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px', marginTop: '4px', fontWeight: 'bold' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: '800', color: '#1e3a8a' }}>SERIAL / TAG NUMBER</label>
            <input value={serialNumber} onChange={e => setSerialNumber(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px', marginTop: '4px', fontWeight: 'bold' }} />
          </div>
        </div>

        {/* TEXT AREAS */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '6px 12px', fontSize: '11px', fontWeight: 'bold', borderRadius: '4px 4px 0 0' }}>PROBLEM DESCRIPTION / INSTALLATION SCOPE</div>
          <textarea value={problemDescription} onChange={e => setProblemDescription(e.target.value)} style={{ width: '100%', height: '60px', padding: '12px', border: '1px solid #e2e8f0', borderTop: 'none', borderRadius: '0 0 4px 4px', fontSize: '12px', outline: 'none', resize: 'none' }} />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <div style={{ backgroundColor: '#16a34a', color: 'white', padding: '6px 12px', fontSize: '11px', fontWeight: 'bold', borderRadius: '4px 4px 0 0' }}>RESOLUTION & WORK PERFORMED</div>
          <textarea value={resolutionAction} onChange={e => setResolutionAction(e.target.value)} style={{ width: '100%', height: '80px', padding: '12px', border: '1px solid #e2e8f0', borderTop: 'none', borderRadius: '0 0 4px 4px', fontSize: '12px', outline: 'none', resize: 'none' }} />
        </div>

        {/* STATUS & REMARKS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
          <div style={{ padding: '15px', border: '1.5px dashed #cbd5e1', borderRadius: '8px' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '11px', fontWeight: '800', color: '#1e3a8a' }}>CALL CLASSIFICATION</p>
            <div style={{ display: 'flex', gap: '15px', marginBottom: '12px' }}>
              {callTypeOptions.map(opt => (
                <label key={opt.id} style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: '600' }}>
                  <input type="radio" checked={callType === opt.id} onChange={() => setCallType(opt.id as any)} style={{ accentColor: '#1e3a8a' }} /> {opt.label}
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '15px' }}>
              {callStatusOptions.map(opt => (
                <label key={opt.id} style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: '600' }}>
                  <input type="radio" checked={callStatus === opt.id} onChange={() => setCallStatus(opt.id as any)} style={{ accentColor: '#16a34a' }} /> {opt.label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: '11px', fontWeight: '800', color: '#1e3a8a' }}>ENGINEER FINAL REMARKS</label>
            <textarea value={engineerRemarks} onChange={e => setEngineerRemarks(e.target.value)} style={{ width: '100%', height: '70px', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '12px', marginTop: '5px', outline: 'none', resize: 'none' }} />
          </div>
        </div>

        {/* SIGNATURE SECTION */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '80px', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', width: '250px' }}>
            <div style={{ borderTop: '2px solid #1e293b', paddingTop: '10px' }}>
              <p style={{ margin: 0, fontSize: '12px', fontWeight: '800', color: '#1e293b' }}>Service Engineer Signature</p>
              <p style={{ margin: 0, fontSize: '10px', color: '#94a3b8' }}>Agmatel India Pvt. Ltd.</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', width: '250px' }}>
            <div style={{ borderTop: '2px solid #1e293b', paddingTop: '10px' }}>
              <p style={{ margin: 0, fontSize: '12px', fontWeight: '800', color: '#1e293b' }}>Customer Signature & Stamp</p>
              <p style={{ margin: 0, fontSize: '10px', color: '#94a3b8' }}>Confirmed Installation</p>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div style={{ marginTop: '50px', textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '15px' }}>
          <p style={{ margin: 0, fontSize: '9px', color: '#cbd5e1', letterSpacing: '1px' }}>ELECTRONIC SERVICE REPORT - PROPERTY OF AGMATEL INDIA PVT LTD</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceReportPage;