import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api';
import './Donate.css';

const Donate = () => {
    const navigate = useNavigate();
    const [paymentConfig, setPaymentConfig] = useState(null);
    const [selectedMethod, setSelectedMethod] = useState('');
    const [loading, setLoading] = useState(true);
    const [donationData, setDonationData] = useState({
        amount: '',
        donor_name: '',
        email: '',
        phone: '',
        category: '',
        message: ''
    });
    const [categories, setCategories] = useState([]);
    const [processing, setProcessing] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchPaymentConfig();
        fetchCategories();
    }, []);

    const fetchPaymentConfig = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/payment-config/`);
            setPaymentConfig(response.data);
            // Auto-select first available method
            if (response.data.available_methods.length > 0) {
                setSelectedMethod(response.data.available_methods[0]);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching payment config:', error);
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/donation-categories/`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    };

    const handleDonation = async (e) => {
        e.preventDefault();

        if (!donationData.amount || parseFloat(donationData.amount) <= 0) {
            showMessage('error', 'Please enter a valid amount');
            return;
        }

        setProcessing(true);

        try {
            // Create donation record
            const donationPayload = {
                amount: donationData.amount,
                donor_name: donationData.donor_name || 'Anonymous',
                donor_email: donationData.email || '',
                donor_phone: donationData.phone || '',
                category: donationData.category || null,
                payment_method: selectedMethod.toUpperCase(),
                message: donationData.message || ''
            };

            const response = await axios.post(`${API_URL}/api/donations/`, donationPayload);

            if (selectedMethod === 'mpesa') {
                handleMpesaDonation(response.data);
            } else if (selectedMethod === 'bank') {
                handleBankDonation(response.data);
            } else {
                showMessage('success', 'Donation initiated! Please complete the payment.');
            }
        } catch (error) {
            console.error('Donation error:', error);
            showMessage('error', error.response?.data?.detail || 'Failed to process donation');
        } finally {
            setProcessing(false);
        }
    };

    const handleMpesaDonation = (donation) => {
        showMessage('success', `M-Pesa STK Push sent to ${donationData.phone}. Please check your phone to complete the payment.`);
        // In production, trigger actual M-Pesa STK Push here
    };

    const handleBankDonation = (donation) => {
        showMessage('success', 'Please use the bank details below to complete your donation. Upload the proof of payment after transfer.');
    };

    if (loading) {
        return (
            <div className="donate-container">
                <div className="loading">Loading payment options...</div>
            </div>
        );
    }

    if (!paymentConfig || paymentConfig.available_methods.length === 0) {
        return (
            <div className="donate-container">
                <div className="empty-state">
                    <h2>💝 Donations</h2>
                    <p>Payment methods are being configured. Please check back soon.</p>
                    <button onClick={() => navigate('/')} className="btn-primary">Back to Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="donate-container">
            <div className="donate-content">
                <h1>💝 Support Our Church</h1>
                <p className="subtitle">Your generosity helps us serve our community and spread God's love</p>

                {message.text && (
                    <div className={`alert alert-${message.type}`}>
                        {message.text}
                    </div>
                )}

                <div className="donation-form-wrapper">
                    <form onSubmit={handleDonation} className="donation-form">
                        {/* Amount & Basic Info */}
                        <div className="form-section">
                            <h3>Donation Details</h3>

                            <div className="form-group">
                                <label>Amount (KES) *</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={donationData.amount}
                                    onChange={(e) => setDonationData({ ...donationData, amount: e.target.value })}
                                    placeholder="e.g., 1000"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Category (Optional)</label>
                                <select
                                    className="form-control"
                                    value={donationData.category}
                                    onChange={(e) => setDonationData({ ...donationData, category: e.target.value })}
                                >
                                    <option value="">General Offering</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Your Name (Optional)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={donationData.donor_name}
                                    onChange={(e) => setDonationData({ ...donationData, donor_name: e.target.value })}
                                    placeholder="Leave blank for anonymous"
                                />
                            </div>

                            <div className="form-group">
                                <label>Email (Optional)</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={donationData.email}
                                    onChange={(e) => setDonationData({ ...donationData, email: e.target.value })}
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>Message (Optional)</label>
                                <textarea
                                    className="form-control"
                                    value={donationData.message}
                                    onChange={(e) => setDonationData({ ...donationData, message: e.target.value })}
                                    placeholder="Leave a message..."
                                    rows="3"
                                />
                            </div>
                        </div>

                        {/* Payment Method Selection */}
                        <div className="form-section">
                            <h3>Payment Method</h3>
                            <div className="payment-methods">
                                {paymentConfig.available_methods.includes('mpesa') && (
                                    <div
                                        className={`payment-method ${selectedMethod === 'mpesa' ? 'active' : ''}`}
                                        onClick={() => setSelectedMethod('mpesa')}
                                    >
                                        <div className="method-icon">📱</div>
                                        <div className="method-name">M-Pesa</div>
                                    </div>
                                )}

                                {paymentConfig.available_methods.includes('paypal') && (
                                    <div
                                        className={`payment-method ${selectedMethod === 'paypal' ? 'active' : ''}`}
                                        onClick={() => setSelectedMethod('paypal')}
                                    >
                                        <div className="method-icon">💳</div>
                                        <div className="method-name">PayPal</div>
                                    </div>
                                )}

                                {paymentConfig.available_methods.includes('stripe') && (
                                    <div
                                        className={`payment-method ${selectedMethod === 'stripe' ? 'active' : ''}`}
                                        onClick={() => setSelectedMethod('stripe')}
                                    >
                                        <div className="method-icon">💳</div>
                                        <div className="method-name">Card</div>
                                    </div>
                                )}

                                {paymentConfig.available_methods.includes('bank') && (
                                    <div
                                        className={`payment-method ${selectedMethod === 'bank' ? 'active' : ''}`}
                                        onClick={() => setSelectedMethod('bank')}
                                    >
                                        <div className="method-icon">🏦</div>
                                        <div className="method-name">Bank Transfer</div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Method-specific fields */}
                        {selectedMethod === 'mpesa' && (
                            <div className="form-section">
                                <h3>M-Pesa Details</h3>
                                <div className="form-group">
                                    <label>Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        value={donationData.phone}
                                        onChange={(e) => setDonationData({ ...donationData, phone: e.target.value })}
                                        placeholder="254XXXXXXXXX"
                                        required
                                    />
                                    <small>You will receive an STK Push to this number</small>
                                </div>
                            </div>
                        )}

                        {selectedMethod === 'bank' && paymentConfig.bank && (
                            <div className="form-section bank-details">
                                <h3>Bank Transfer Details</h3>
                                <div className="bank-info">
                                    {paymentConfig.bank.account_name && (
                                        <div className="info-item">
                                            <strong>Account Name:</strong> {paymentConfig.bank.account_name}
                                        </div>
                                    )}
                                    {paymentConfig.bank.account_number && (
                                        <div className="info-item">
                                            <strong>Account Number:</strong> {paymentConfig.bank.account_number}
                                        </div>
                                    )}
                                    {paymentConfig.bank.bank_name && (
                                        <div className="info-item">
                                            <strong>Bank:</strong> {paymentConfig.bank.bank_name}
                                        </div>
                                    )}
                                    {paymentConfig.bank.branch && (
                                        <div className="info-item">
                                            <strong>Branch:</strong> {paymentConfig.bank.branch}
                                        </div>
                                    )}
                                    {paymentConfig.bank.swift_code && (
                                        <div className="info-item">
                                            <strong>SWIFT Code:</strong> {paymentConfig.bank.swift_code}
                                        </div>
                                    )}
                                </div>
                                <p className="note">Please transfer the amount and keep your receipt for verification.</p>
                            </div>
                        )}

                        <button type="submit" className="btn-donate" disabled={processing}>
                            {processing ? 'Processing...' : `Donate KES ${donationData.amount || '0'}`}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Donate;
