import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Give = () => {
  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'info', message: 'Processing...' });

    try {
      const payload = {
        ...formData,
        transaction_id: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        status: 'pending'
      };

      await axios.post(`${API_URL}/api/donations/`, payload);
      setStatus({ type: 'success', message: 'Thank you! Your donation details have been recorded. Please complete the payment using the details below.' });
      setFormData({
        amount: '',
        donor_name: '',
        donor_email: '',
        donor_phone: '',
        category: '',
        payment_method: 'mpesa',
        notes: ''
      });
    } catch (err) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      console.error(err);
    }
  };
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState('online');
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    donor_name: '',
    donor_email: '',
    donor_phone: '',
    category: '',
    payment_method: 'mpesa',
    notes: ''
  });
  const [offlineData, setOfflineData] = useState({
    transaction_code: '',
    amount: '',
    payment_time: '',
    donor_name: '',
    donor_phone: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  // Payment details - these can be managed by admin in settings
  const paymentInfo = {
    tillNumber: '5678901',
    paybill: '123456',
    accountNumber: 'CTK-DONATION',
    bankName: 'KCB Bank',
    bankAccount: '1234567890',
    bankBranch: 'Nairobi Main',
    paypalEmail: 'give@ctk-church.org'
  };

  useEffect(() => {
    axios.get(`${API_URL}/api/donation-categories/`)
      .then(res => setCategories(res.data))
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOfflineChange = (e) => {
    if (e.target.name === 'proof_of_payment') {
      setOfflineData({ ...offlineData, proof_of_payment: e.target.files[0] });
    } else {
      setOfflineData({ ...offlineData, [e.target.name]: e.target.value });
    }
  };

  const handleOfflineSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'info', message: 'Submitting your offline payment confirmation...' });

    const formData = new FormData();
    formData.append('amount', offlineData.amount);
    formData.append('donor_name', offlineData.donor_name);
    formData.append('donor_phone', offlineData.donor_phone);
    formData.append('payment_method', 'mpesa');
    formData.append('transaction_id', offlineData.transaction_code);
    formData.append('status', 'pending');
    formData.append('notes', `Offline payment submitted. Time: ${offlineData.payment_time}`);
    if (offlineData.proof_of_payment) {
      formData.append('proof_of_payment', offlineData.proof_of_payment);
    }

    try {
      await axios.post(`${API_URL}/api/donations/`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setStatus({ type: 'success', message: 'Thank you! Your payment confirmation has been submitted. We will verify and record your donation.' });
      setOfflineData({
        transaction_code: '',
        amount: '',
        payment_time: '',
        donor_name: '',
        donor_phone: '',
        proof_of_payment: null
      });
    } catch (err) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      console.error(err);
    }
  };

  return (
    <div className="container my-5">
      <div className="hero mb-5 text-center">
        <h1 className="display-4 fw-bold" style={{ color: 'var(--primary-color)' }}>Support Our Mission</h1>
        <p className="lead text-muted">Your offering sustains our worship and outreach. Give cheerfully!</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Tab Navigation */}
          <ul className="nav nav-pills nav-fill mb-4" style={{ gap: '10px' }}>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'online' ? 'active' : ''}`}
                onClick={() => setActiveTab('online')}
                style={activeTab === 'online' ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
              >
                💳 Online Donation
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'offline' ? 'active' : ''}`}
                onClick={() => setActiveTab('offline')}
                style={activeTab === 'offline' ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
              >
                📱 Offline / M-Pesa Payment
              </button>
            </li>
          </ul>

          {status.message && (
            <div className={`alert alert-${status.type === 'success' ? 'success' : status.type === 'error' ? 'danger' : 'info'} mb-4`}>
              {status.message}
            </div>
          )}

          {/* Online Donation Tab */}
          {activeTab === 'online' && (
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <h3 className="card-title text-center mb-4">Make an Online Donation</h3>

                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Amount (KES) <span className="text-danger">*</span></label>
                    <input
                      type="number"
                      className="form-control"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Category <span className="text-danger">*</span></label>
                    <select
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a Cause...</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Full Name (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="donor_name"
                      value={formData.donor_name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="donor_email"
                      value={formData.donor_email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="donor_phone"
                      value={formData.donor_phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Payment Method</label>
                    <div className="d-flex gap-3 flex-wrap">
                      {['mpesa', 'paypal', 'bank', 'stripe'].map(method => (
                        <div className="form-check" key={method}>
                          <input
                            className="form-check-input"
                            type="radio"
                            name="payment_method"
                            value={method}
                            checked={formData.payment_method === method}
                            onChange={handleChange}
                          />
                          <label className="form-check-label text-capitalize">
                            {method === 'stripe' ? 'Card' : method === 'mpesa' ? 'M-Pesa' : method}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Notes / Prayer Request</label>
                    <textarea
                      className="form-control"
                      name="notes"
                      rows="2"
                      value={formData.notes}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="col-12 text-center mt-4">
                    <button type="submit" className="btn btn-lg px-5" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                      Proceed to Give
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Offline Payment Tab */}
          {activeTab === 'offline' && (
            <div className="row g-4">
              {/* Payment Details Card */}
              <div className="col-md-6">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-4">
                    <h4 className="card-title mb-4">📱 M-Pesa Payment Details</h4>

                    {/* Till Number */}
                    <div className="payment-detail-box mb-3 p-3 rounded" style={{ backgroundColor: '#f8f9fa', border: '2px dashed var(--primary-color)' }}>
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <small className="text-muted d-block">Till Number (Buy Goods)</small>
                          <span className="fs-4 fw-bold" style={{ color: 'var(--primary-color)' }}>{paymentInfo.tillNumber}</span>
                        </div>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => copyToClipboard(paymentInfo.tillNumber, 'till')}
                        >
                          {copied === 'till' ? '✓ Copied!' : '📋 Copy'}
                        </button>
                      </div>
                    </div>

                    {/* Paybill */}
                    <div className="payment-detail-box mb-3 p-3 rounded" style={{ backgroundColor: '#f8f9fa', border: '2px dashed #28a745' }}>
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <small className="text-muted d-block">Paybill Number</small>
                          <span className="fs-4 fw-bold text-success">{paymentInfo.paybill}</span>
                        </div>
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => copyToClipboard(paymentInfo.paybill, 'paybill')}
                        >
                          {copied === 'paybill' ? '✓ Copied!' : '📋 Copy'}
                        </button>
                      </div>
                      <div className="mt-2">
                        <small className="text-muted">Account Number: </small>
                        <span className="fw-bold">{paymentInfo.accountNumber}</span>
                        <button
                          className="btn btn-sm btn-link p-0 ms-2"
                          onClick={() => copyToClipboard(paymentInfo.accountNumber, 'account')}
                        >
                          {copied === 'account' ? '✓' : '📋'}
                        </button>
                      </div>
                    </div>

                    {/* Bank Details */}
                    <div className="payment-detail-box p-3 rounded" style={{ backgroundColor: '#fff3cd', border: '1px solid #ffc107' }}>
                      <h6 className="mb-2">🏦 Bank Transfer</h6>
                      <p className="mb-1"><small className="text-muted">Bank:</small> {paymentInfo.bankName}</p>
                      <p className="mb-1"><small className="text-muted">Account:</small> {paymentInfo.bankAccount}
                        <button
                          className="btn btn-sm btn-link p-0 ms-2"
                          onClick={() => copyToClipboard(paymentInfo.bankAccount, 'bank')}
                        >
                          {copied === 'bank' ? '✓' : '📋'}
                        </button>
                      </p>
                      <p className="mb-0"><small className="text-muted">Branch:</small> {paymentInfo.bankBranch}</p>
                    </div>

                    <div className="alert alert-info mt-4 mb-0">
                      <small>
                        <strong>💡 How to Pay:</strong><br />
                        1. Go to M-Pesa on your phone<br />
                        2. Select "Lipa na M-Pesa" → "Buy Goods and Services"<br />
                        3. Enter Till Number: <strong>{paymentInfo.tillNumber}</strong><br />
                        4. Enter your amount and confirm<br />
                        5. Submit the confirmation form here →
                      </small>
                    </div>
                  </div>
                </div>
              </div>

              {/* Confirmation Form Card */}
              <div className="col-md-6">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-4">
                    <h4 className="card-title mb-4">✅ Confirm Your Payment</h4>
                    <p className="text-muted small mb-4">
                      After making your M-Pesa payment, please fill in the details below so we can record your donation.
                    </p>

                    <form onSubmit={handleOfflineSubmit}>
                      <div className="mb-3">
                        <label className="form-label">M-Pesa Transaction Code <span className="text-danger">*</span></label>
                        <input
                          type="text"
                          className="form-control"
                          name="transaction_code"
                          placeholder="e.g., QJK2ABC123"
                          value={offlineData.transaction_code}
                          onChange={handleOfflineChange}
                          required
                          style={{ textTransform: 'uppercase' }}
                        />
                        <small className="text-muted">The code from your M-Pesa confirmation message</small>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Amount Paid (KES) <span className="text-danger">*</span></label>
                        <input
                          type="number"
                          className="form-control"
                          name="amount"
                          placeholder="Enter amount paid"
                          value={offlineData.amount}
                          onChange={handleOfflineChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Payment Date & Time <span className="text-danger">*</span></label>
                        <input
                          type="datetime-local"
                          className="form-control"
                          name="payment_time"
                          value={offlineData.payment_time}
                          onChange={handleOfflineChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Proof of Payment (Screenshot/Photo)</label>
                        <input
                          type="file"
                          className="form-control"
                          name="proof_of_payment"
                          accept="image/*,application/pdf"
                          onChange={handleOfflineChange}
                        />
                        <small className="text-muted">Optional but helpful for faster verification</small>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Your Name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="donor_name"
                          placeholder="Enter your name"
                          value={offlineData.donor_name}
                          onChange={handleOfflineChange}
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          className="form-control"
                          name="donor_phone"
                          placeholder="e.g., 0712345678"
                          value={offlineData.donor_phone}
                          onChange={handleOfflineChange}
                        />
                      </div>

                      <button type="submit" className="btn w-100" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                        Submit Payment Confirmation
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Payment Information Footer */}
          <div className="mt-5 pt-4 border-top text-center">
            <p className="text-muted small">
              <strong>Questions about giving?</strong> Contact us at <a href="mailto:give@ctk-church.org">give@ctk-church.org</a> or call <a href="tel:+254700000000">+254 700 000 000</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Give;

