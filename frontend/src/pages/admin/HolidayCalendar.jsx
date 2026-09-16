import React, { useState, useEffect } from 'react';
import holidayService from '../../services/holidayService';
import { Calendar, Plus, Calculator } from 'lucide-react';

const HolidayCalendar = () => {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Holiday form
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');
  const [isNational, setIsNational] = useState(false);

  // Working days calculator state
  const [startDate, setStartDate] = useState('2026-08-01');
  const [endDate, setEndDate] = useState('2026-08-31');
  const [netDays, setNetDays] = useState(null);

  const fetchHolidays = async () => {
    try {
      const data = await holidayService.getHolidays();
      setHolidays(data);
    } catch (err) {
      console.error('Failed to load holidays:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const handleAddHoliday = async (e) => {
    e.preventDefault();
    try {
      await holidayService.addHoliday({
        holidayName: name,
        holidayDate: date,
        reason: reason,
        isNationalHoliday: isNational,
      });
      setName('');
      setDate('');
      setReason('');
      fetchHolidays();
    } catch (err) {
      alert('Error adding holiday');
    }
  };

  const handleCalculateWorkingDays = async (e) => {
    e.preventDefault();
    try {
      const result = await holidayService.getWorkingDays(startDate, endDate);
      setNetDays(result.netWorkingDays);
    } catch (err) {
      alert('Error calculating working days');
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem' }}>Academic Holiday Calendar & Working Days</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Configure national/gazetted holidays and calculate net working days for attendance denominators
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} color="var(--color-primary)" /> Configure School Holiday
          </h3>

          <form onSubmit={handleAddHoliday}>
            <div className="form-group">
              <label className="form-label">Holiday Name</label>
              <input type="text" className="form-input" placeholder="Independence Day" value={name} onChange={e => setName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={date} onChange={e => setDate(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">Reason / Gazette Ref</label>
              <input type="text" className="form-input" placeholder="National Holiday Gazette #401" value={reason} onChange={e => setReason(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
              Add Holiday to Calendar
            </button>
          </form>
        </div>

        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calculator size={20} color="var(--color-secondary)" /> Net Working Days Calculator
          </h3>

          <form onSubmit={handleCalculateWorkingDays}>
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input type="date" className="form-input" value={startDate} onChange={e => setStartDate(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">End Date</label>
              <input type="date" className="form-input" value={endDate} onChange={e => setEndDate(e.target.value)} required />
            </div>

            <button type="submit" className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }}>
              Compute Net Working Days
            </button>
          </form>

          {netDays !== null && (
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Computed Net Working Days:</span>
              <h2 style={{ fontSize: '1.8rem', color: '#a5b4fc' }}>{netDays} Days</h2>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.75rem' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calendar size={20} color="var(--color-primary)" /> Configured Gazette Holidays List
        </h3>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <div className="spinner"></div>
          </div>
        ) : holidays.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No gazetted holidays configured for current academic year.
          </div>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Holiday Name</th>
                  <th>Date</th>
                  <th>Reason / Details</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h) => (
                  <tr key={h.id}>
                    <td style={{ fontWeight: 600 }}>{h.holidayName}</td>
                    <td>{h.holidayDate}</td>
                    <td>{h.reason || 'Gazetted Holiday'}</td>
                    <td><span className="badge badge-warning">Gazetted</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default HolidayCalendar;
