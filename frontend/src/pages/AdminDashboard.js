import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './AdminDashboard.css';

import API_URL from '../api';

// Create axios instance with base URL
// const API_URL is now imported


const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedSection, setExpandedSection] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [data, setData] = useState({
    events: [], sermons: [], rotas: [], verses: [], gallery: [], offerings: [],
    prayers: [], liturgical: [], news: [], volunteers: [], streams: [], directory: [],
    ministries: [], lectionary: [], sermonNotes: [], feedback: [],
    settings: [], donations: [], donationCategories: [], members: [], notifications: [],
    // New data categories
    sundaySchool: [], visitors: [], dedication: [], catechism: [],
    pledges: [], expenses: [], accounts: [], banks: [], assets: [], assetCategories: [],
    smsMessages: [], meetings: [],
    subParishes: [], jumuiyas: [], servicePrograms: [], projects: [],
    weddings: [], jobOpportunities: [],
    employees: [], payroll: [],
    socialLinks: [], users: []
  });
  const [analytics, setAnalytics] = useState({
    totalEvents: 0,
    totalSermons: 0,
    totalDonations: 0,
    totalMembers: 0,
    totalPrayers: 0,
    totalGalleryItems: 0,
    totalStreams: 0,
    totalVisitors: 0,
    totalSundaySchool: 0,
    totalBaptized: 0,
    donationsByMethod: {},
    financeBreakdown: {},
    recentActivity: []
  });
  const [newData, setNewData] = useState({
    event: { title: '', date: '', description: '', image: null, image_url: '', video: null, video_url: '' },
    sermon: { title: '', date: '', text: '', audio: null, video: null },
    rota: { title: '', date: '', details: '' },
    verse: { verse_text: '', reference: '', date: '' },
    gallery: { title: '', description: '', date: '', image: null, video: null, category: '', tags: '' },
    offering: { amount: '', donor_name: '', date: '', note: '' },
    prayer: { request: '', name: '', is_anonymous: false },
    liturgical: { name: '', date: '', color: '', description: '' },
    news: { title: '', content: '', image: null, image_url: '', video: null, video_url: '', date: '' },
    volunteer: { title: '', date: '' },
    stream: { title: '', video_url: '', date: '', is_live: false, description: '' },
    directory: { name: '', email: '', phone: '', is_public: false },
    ministry: { name: '', description: '', leader: '', meeting_time: '' },
    lectionary: { date: '', old_testament: '', psalm: '', epistle: '', gospel: '' },
    sermonNote: { sermon: null, file: null, description: '' },
    feedback: { name: '', email: '', message: '' },
    setting: { key: '', value: '', category: '', is_encrypted: false },
    donation: { amount: '', donor_name: '', donor_email: '', payment_method: 'mpesa', status: 'completed', proof_of_payment: null },
    donationCategory: { name: '', description: '', target_amount: '' },
    member: { phone: '', address: '' },
    notification: { title: '', message: '', notification_type: 'email' },

    // New Forms
    sundaySchool: { student_name: '', parent_name: '', parent_contact: '', age: '', class_level: '' },
    visitor: { name: '', phone: '', visit_date: '', purpose: '', follow_up_required: false },
    dedication: { child_name: '', parent_names: '', date_requested: '', ceremony_date: '', is_approved: false },
    catechism: { student_name: '', level: '', start_date: '', status: 'In Progress' },
    pledge: { amount: '', purpose: '', date_pledged: '', deadline: '', is_fulfilled: false },
    expense: { title: '', amount: '', category: '', date_incurred: '', receipt: null, description: '' },
    account: { name: '', account_number: '', bank_name: '', balance: '' },
    bank: { name: '', branch: '', contact_person: '', phone: '' },
    asset: { name: '', category: '', purchase_date: '', cost: '', condition: '', location: '', serial_number: '' },
    assetCategory: { name: '' },
    smsMessage: { recipient_group: '', message: '' },
    meeting: { title: '', date: '', location: '', agenda: '', minutes: '' },
    subParish: { name: '', location: '', leader: '', meeting_day: '' },
    jumuiya: { name: '', patron_saint: '', leader: '' },
    serviceProgram: { title: '', date: '', file: null },
    project: { name: '', description: '', start_date: '', end_date: '', budget: '', status: 'Planned' },
    wedding: { groom_name: '', bride_name: '', wedding_date: '', status: 'Scheduled' },
    jobOpportunity: { title: '', description: '', requirements: '', deadline: '', is_active: true },
    employee: { full_name: '', position: '', phone: '', email: '', hire_date: '', salary: '', is_active: true },
    payroll: { employee: '', month: '', basic_salary: '', allowances: '', deductions: '', net_salary: '', is_paid: false },
    socialLink: { platform: '', url: '', is_active: true },
    user: { first_name: '', last_name: '', email: '', password: '', is_staff: false, is_active: true },
    // Admin Profile & Settings
    adminProfile: { first_name: '', last_name: '', email: '' },
    changePassword: { old_password: '', new_password: '', confirm_password: '' },
    paymentSettings: {
      mpesa: { consumer_key: '', consumer_secret: '', shortcode: '', passkey: '', callback_url: '', environment: 'sandbox' },
      paypal: { client_id: '', client_secret: '', mode: 'sandbox' },
      stripe: { publishable_key: '', secret_key: '' },
      bank: { account_name: '', account_number: '', bank_name: '', branch: '', swift_code: '' }
    }
  });

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Function to refresh the access token
  const refreshAccessToken = useCallback(async () => {
    try {
      const refresh = localStorage.getItem('refreshToken');
      if (!refresh) {
        throw new Error('No refresh token');
      }
      const response = await axios.post(`${API_URL}/api/token/refresh/`, {
        refresh: refresh
      });
      const newToken = response.data.access;
      localStorage.setItem('token', newToken);
      return newToken;
    } catch (error) {
      // Refresh failed, redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      navigate('/admin-login');
      return null;
    }
  }, [navigate]);

  // Create API instance with automatic token refresh
  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: API_URL,
    });

    // Request interceptor to add token
    instance.interceptors.request.use(
      (config) => {
        const currentToken = localStorage.getItem('token');
        if (currentToken) {
          config.headers.Authorization = `Bearer ${currentToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // If 401 and we haven't already tried to refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await refreshAccessToken();
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return instance(originalRequest);
            }
          } catch (refreshError) {
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    return instance;
  }, [refreshAccessToken]);

  // Sidebar configuration with all requested categories
  const sidebarConfig = {
    overview: { icon: '📊', label: 'Dashboard Overview' },
    memberManagement: {
      icon: '👥',
      label: 'Member Management',
      items: [
        { key: 'members', label: 'Church Members', icon: '⛪' },
        { key: 'sundaySchool', label: 'Sunday School', icon: '📚' },
        { key: 'visitors', label: 'Visitors Management', icon: '🚶' },
        { key: 'dedication', label: 'Children for Dedication', icon: '👶' },
        { key: 'catechism', label: 'Catechism Registration', icon: '📖' }
      ]
    },
    churchFinance: {
      icon: '💰',
      label: 'Church Finance',
      items: [
        { key: 'offerings', label: 'Offerings', icon: '💵' },
        { key: 'lent', label: 'Lent', icon: '✝️' },
        { key: 'tithe', label: 'Tithe', icon: '📊' },
        { key: 'massIntention', label: 'Mass of Intention', icon: '🕯️' },
        { key: 'familyDay', label: 'Family Day', icon: '👨‍👩‍👧' },
        { key: 'otherContributions', label: 'Other Contributions', icon: '💳' },
        { key: 'pledges', label: 'Pledges', icon: '📝' },
        { key: 'otherRevenue', label: 'Other Revenue', icon: '💹' },
        { key: 'donations', label: 'Donations', icon: '🎁' }
      ]
    },
    communications: {
      icon: '📧',
      label: 'Communications',
      items: [
        { key: 'smsOutbox', label: 'SMS Outbox', icon: '📤' },
        { key: 'sendSms', label: 'Send SMS', icon: '📱' },
        { key: 'emailMessaging', label: 'Email Messaging', icon: '✉️' },
        { key: 'meetings', label: 'Meetings & Announcements', icon: '📢' },
        { key: 'bibleQuote', label: 'Bible Quote & Inspirations', icon: '📖' }
      ]
    },
    churchServices: {
      icon: '⛪',
      label: 'Church Services',
      items: [
        { key: 'subParish', label: 'Sub Parish', icon: '🏘️' },
        { key: 'jumuiya', label: 'Jumuiya', icon: '🤝' },
        { key: 'servicePrograms', label: 'Service Programs', icon: '📋' },
        { key: 'serviceAttendance', label: 'Service Attendance', icon: '✅' },
        { key: 'prayers', label: 'Prayer Request', icon: '🙏' },
        { key: 'churchProjects', label: 'Church Projects', icon: '🏗️' }
      ]
    },
    churchResources: {
      icon: '📚',
      label: 'Church Resources',
      items: [
        { key: 'weddingBells', label: 'Wedding Bells', icon: '💒' },
        { key: 'sermons', label: 'Video & Church Sermons', icon: '🎬' },
        { key: 'jobOpportunity', label: 'Job & Intern Opportunity', icon: '💼' }
      ]
    },
    content: {
      icon: '📰',
      label: 'Content Management',
      items: [
        { key: 'news', label: 'News', icon: '📰' },
        { key: 'events', label: 'Events', icon: '📅' },
        { key: 'gallery', label: 'Gallery', icon: '📸' },
        { key: 'streams', label: 'Live Streams', icon: '🎥' },
        { key: 'verses', label: 'Daily Verses', icon: '📖' },
        { key: 'socialLinks', label: 'Social Media', icon: '🔗' }
      ]
    },
    employee: {
      icon: '👔',
      label: 'Employee',
      items: [
        { key: 'addEmployee', label: 'Add Employee', icon: '➕' },
        { key: 'manageEmployee', label: 'Manage Employee', icon: '📋' }
      ]
    },
    payroll: {
      icon: '💳',
      label: 'Payroll',
      items: [
        { key: 'salariedEmployees', label: 'Salaried Employees', icon: '👥' },
        { key: 'processedSalaries', label: 'Processed Salaries', icon: '✅' },
        { key: 'advancedSalaries', label: 'Advanced Salaries', icon: '⏩' },
        { key: 'deductions', label: 'Deductions', icon: '➖' },
        { key: 'allowance', label: 'Allowance', icon: '➕' }
      ]
    },
    assetManagement: {
      icon: '🏢',
      label: 'Asset Management',
      items: [
        { key: 'assetCategory', label: 'Asset Category', icon: '📁' },
        { key: 'assetItem', label: 'Asset Item', icon: '🔧' },
        { key: 'assetStock', label: 'Asset Stock', icon: '📦' },
        { key: 'takeStock', label: 'Take Stock', icon: '📋' }
      ]
    },
    accounts: {
      icon: '📒',
      label: 'Accounts',
      items: [
        { key: 'createAccounts', label: 'Create Accounts', icon: '➕' },
        { key: 'manageAccounts', label: 'Manage Accounts', icon: '📋' },
        { key: 'received', label: 'Received', icon: '📥' },
        { key: 'payment', label: 'Payment', icon: '💸' },
        { key: 'accountsSummary', label: 'Accounts Summary', icon: '📊' },
        { key: 'chequeManager', label: 'Cheque Manager', icon: '📝' },
        { key: 'budgetAllocation', label: 'Budget Allocation', icon: '💰' },
        { key: 'expenses', label: 'Expenses', icon: '📉' },
        { key: 'pettyCash', label: 'Petty Cash', icon: '💵' }
      ]
    },
    bank: {
      icon: '🏦',
      label: 'Bank',
      items: [
        { key: 'addBank', label: 'Add New Bank', icon: '➕' },
        { key: 'manageBank', label: 'Manage Bank', icon: '📋' }
      ]
    },
    churchSettings: {
      icon: '⚙️',
      label: 'Church Settings',
      items: [
        { key: 'manageChurch', label: 'Manage Church', icon: '⛪' },
        { key: 'adminProfile', label: 'My Profile', icon: '👤' },
        { key: 'changePassword', label: 'Change Password', icon: '🔑' },
        { key: 'addUser', label: 'Add User', icon: '➕' },
        { key: 'manageUsers', label: 'Manage Users', icon: '👥' },
        { key: 'paymentSettings', label: 'Payment Settings', icon: '💳' },
        { key: 'emailConfig', label: 'Email Configuration', icon: '✉️' },
        { key: 'settings', label: 'General Settings', icon: '⚙️' }
      ]
    }
  };


  const fetchData = useCallback(async () => {
    if (!token) {
      navigate('/admin-login');
      return;
    }
    setLoading(true);
    const endpoints = [
      { url: 'events', key: 'events' },
      { url: 'sermons', key: 'sermons' },
      { url: 'rotas', key: 'rotas' },
      { url: 'verses', key: 'verses' },
      { url: 'gallery', key: 'gallery' },
      { url: 'offerings', key: 'offerings' },
      { url: 'prayers', key: 'prayers' },
      { url: 'liturgical', key: 'liturgical' },
      { url: 'news', key: 'news' },
      { url: 'volunteers', key: 'volunteers' },
      { url: 'streams', key: 'streams' },
      { url: 'directory', key: 'directory' },
      { url: 'ministries', key: 'ministries' },
      { url: 'lectionary', key: 'lectionary' },
      { url: 'sermon-notes', key: 'sermonNotes' },
      { url: 'feedback', key: 'feedback' },
      { url: 'donations', key: 'donations' },
      { url: 'donation-categories', key: 'donationCategories' },
      { url: 'members', key: 'members' },
      { url: 'notifications', key: 'notifications' },
      // New Endpoints
      { url: 'sunday-school', key: 'sundaySchool' },
      { url: 'visitors', key: 'visitors' },
      { url: 'dedications', key: 'dedication' },
      { url: 'catechism', key: 'catechism' },
      { url: 'pledges', key: 'pledges' },
      { url: 'expenses', key: 'expenses' },
      { url: 'accounts', key: 'accounts' },
      { url: 'banks', key: 'banks' },
      { url: 'assets', key: 'assets' },
      { url: 'asset-categories', key: 'assetCategories' },
      { url: 'sms-messages', key: 'smsMessages' },
      { url: 'meetings', key: 'meetings' },
      { url: 'sub-parishes', key: 'subParishes' },
      { url: 'jumuiyas', key: 'jumuiyas' },
      { url: 'service-programs', key: 'servicePrograms' },
      { url: 'projects', key: 'projects' },
      { url: 'weddings', key: 'weddings' },
      { url: 'job-opportunities', key: 'jobOpportunities' },
      { url: 'employees', key: 'employees' },
      { url: 'payroll', key: 'payroll' },
      { url: 'social-links', key: 'socialLinks' },
      { url: 'users', key: 'users' }
    ];

    const results = {};
    for (const endpoint of endpoints) {
      try {
        const res = await api.get(`/api/${endpoint.url}/`);
        results[endpoint.key] = res.data;
      } catch (err) {
        console.error(`Error fetching ${endpoint.url}:`, err);
        results[endpoint.key] = [];
      }
    }
    setData(prev => ({ ...prev, ...results }));
    setLoading(false);

    // Calculate analytics with finance breakdown
    const donationsByMethod = {};
    // Calculate Finance Breakdown
    const financeBreakdown = {
      offerings: 0,
      tithes: 0,
      thanksgiving: 0,
      ministrySupport: 0,
      otherContributions: 0,
      paidPledges: 0
    };

    results.offerings?.forEach(o => {
      financeBreakdown.offerings += parseFloat(o.amount || 0);
    });

    results.donations?.forEach(d => {
      const amount = parseFloat(d.amount || 0);
      donationsByMethod[d.payment_method] = (donationsByMethod[d.payment_method] || 0) + amount;

      const categoryName = d.category_name?.toLowerCase() || '';
      if (categoryName.includes('tithe')) {
        financeBreakdown.tithes += amount;
      } else if (categoryName.includes('thanksgiving')) {
        financeBreakdown.thanksgiving += amount;
      } else if (categoryName.includes('ministry')) {
        financeBreakdown.ministrySupport += amount;
      } else {
        financeBreakdown.otherContributions += amount;
      }
    });

    results.pledges?.forEach(p => {
      if (p.is_fulfilled) {
        financeBreakdown.paidPledges += parseFloat(p.amount || 0);
      }
    });

    setAnalytics({
      totalEvents: results.events?.length || 0,
      totalSermons: results.sermons?.length || 0,
      totalDonations: (results.donations?.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0) || 0) +
        (results.offerings?.reduce((sum, o) => sum + parseFloat(o.amount || 0), 0) || 0),
      totalMembers: (results.members?.length || 0) + (results.directory?.length || 0),
      totalPrayers: results.prayers?.length || 0,
      totalGalleryItems: results.gallery?.length || 0,
      totalStreams: results.streams?.length || 0,
      totalVisitors: results.visitors?.length || 0,
      totalSundaySchool: results.sundaySchool?.length || 0,
      totalBaptized: results.members?.filter(m => m.baptism_date).length || 0,
      donationsByMethod,
      financeBreakdown,
      recentActivity: [
        ...(results.events?.slice(-5).map(e => ({ type: 'Event', title: e.title, date: e.date })) || []),
        ...(results.sermons?.slice(-5).map(s => ({ type: 'Sermon', title: s.title, date: s.date })) || []),
        ...(results.donations?.slice(-5).map(d => ({ type: 'Donation', title: `${d.donor_name || 'Anonymous'} - KES ${d.amount}`, date: d.date })) || []),
        ...(results.prayers?.slice(-3).map(p => ({ type: 'Prayer', title: p.name || 'Anonymous', date: p.date_submitted })) || [])
      ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 12)
    });
  }, [token, navigate, api]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Fetch admin profile when that tab is selected
  useEffect(() => {
    if (activeTab === 'adminProfile' && token) {
      api.get('/api/admin-profile/').then(res => {
        setNewData(prev => ({
          ...prev,
          adminProfile: {
            first_name: res.data.first_name || '',
            last_name: res.data.last_name || '',
            email: res.data.email || ''
          }
        }));
      }).catch(err => console.error('Error fetching admin profile:', err));
    }
  }, [activeTab, token, api]);

  // Fetch payment settings when that tab is selected
  useEffect(() => {
    if (activeTab === 'paymentSettings' && token) {
      api.get('/api/payment-settings/').then(res => {
        // Parse the settings and update state for each provider
        const settings = res.data;
        const updatedSettings = { ...newData.paymentSettings };

        // M-Pesa settings
        if (settings.mpesa_consumer_key) updatedSettings.mpesa.consumer_key = settings.mpesa_consumer_key;
        if (settings.mpesa_consumer_secret) updatedSettings.mpesa.consumer_secret = settings.mpesa_consumer_secret;
        if (settings.mpesa_shortcode) updatedSettings.mpesa.shortcode = settings.mpesa_shortcode;
        if (settings.mpesa_passkey) updatedSettings.mpesa.passkey = settings.mpesa_passkey;
        if (settings.mpesa_callback_url) updatedSettings.mpesa.callback_url = settings.mpesa_callback_url;
        if (settings.mpesa_environment) updatedSettings.mpesa.environment = settings.mpesa_environment;

        // PayPal settings
        if (settings.paypal_client_id) updatedSettings.paypal.client_id = settings.paypal_client_id;
        if (settings.paypal_client_secret) updatedSettings.paypal.client_secret = settings.paypal_client_secret;
        if (settings.paypal_mode) updatedSettings.paypal.mode = settings.paypal_mode;

        // Stripe settings
        if (settings.stripe_publishable_key) updatedSettings.stripe.publishable_key = settings.stripe_publishable_key;
        if (settings.stripe_secret_key) updatedSettings.stripe.secret_key = settings.stripe_secret_key;

        // Bank settings
        if (settings.bank_account_name) updatedSettings.bank.account_name = settings.bank_account_name;
        if (settings.bank_account_number) updatedSettings.bank.account_number = settings.bank_account_number;
        if (settings.bank_bank_name) updatedSettings.bank.bank_name = settings.bank_bank_name;
        if (settings.bank_branch) updatedSettings.bank.branch = settings.bank_branch;
        if (settings.bank_swift_code) updatedSettings.bank.swift_code = settings.bank_swift_code;

        setNewData(prev => ({ ...prev, paymentSettings: updatedSettings }));
      }).catch(err => console.error('Error fetching payment settings:', err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, token]);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    navigate('/admin-login');
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? '' : section);
  };

  const getEndpointUrl = (tabName) => {
    const mapping = {
      sermonNotes: 'sermon-notes',
      donationCategories: 'donation-categories',
      socialLinks: 'social-links'
    };
    return mapping[tabName] || tabName;
  };

  const handleAdd = async (e, endpoint, newDataKey, pluralDataKey) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    for (const key in newData[newDataKey]) {
      const value = newData[newDataKey][key];
      if (value !== null && value !== '' && value !== undefined) {
        // Convert datetime-local format to ISO format for Django
        if (key === 'date' && typeof value === 'string' && value.includes('T')) {
          // Append timezone or convert to proper format
          formData.append(key, value + ':00Z');
        } else {
          formData.append(key, value);
        }
      }
    }

    try {
      const res = await api.post(`/api/${endpoint}/`, formData);
      setData(prev => ({ ...prev, [pluralDataKey]: [...(prev[pluralDataKey] || []), res.data] }));
      // Reset form
      const resetObj = {};
      for (const key in newData[newDataKey]) {
        resetObj[key] = typeof newData[newDataKey][key] === 'boolean' ? false :
          newData[newDataKey][key] === null ? null : '';
      }
      setNewData(prev => ({ ...prev, [newDataKey]: resetObj }));
      showMessage('success', `${newDataKey.charAt(0).toUpperCase() + newDataKey.slice(1)} added successfully!`);
    } catch (error) {
      console.error(`Error adding ${endpoint}:`, error.response?.data || error);
      // Extract detailed error message
      let errorMsg = 'Please check all required fields.';
      if (error.response?.data) {
        if (typeof error.response.data === 'object') {
          // Django validation errors are usually in format { field: [errors] }
          const errors = Object.entries(error.response.data)
            .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`)
            .join('; ');
          errorMsg = errors || errorMsg;
        } else if (error.response.data.detail) {
          errorMsg = error.response.data.detail;
        }
      }
      showMessage('error', `Failed to add ${newDataKey}. ${errorMsg}`);
    }
    setLoading(false);
  };

  const handleDelete = async (endpoint, id, dataKey) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    setLoading(true);
    try {
      await api.delete(`/api/${endpoint}/${id}/`);
      setData(prev => ({ ...prev, [dataKey]: prev[dataKey].filter(item => item.id !== id) }));
      showMessage('success', 'Item deleted successfully!');
    } catch (error) {
      console.error(`Error deleting:`, error);
      showMessage('error', 'Failed to delete item.');
    }
    setLoading(false);
  };

  const renderForm = (endpoint, newDataKey, pluralDataKey, fields) => (
    <form onSubmit={(e) => handleAdd(e, endpoint, newDataKey, pluralDataKey)} className="modern-form">
      <div className="row">
        {fields.map(field => (
          <div key={field.name} className={`mb-3 ${field.fullWidth ? 'col-12' : 'col-md-6'}`}>
            <label className="form-label">{field.label}{field.required && <span className="text-danger"> *</span>}</label>
            {field.type === 'textarea' ? (
              <textarea
                className="form-control"
                placeholder={field.label}
                value={newData[newDataKey]?.[field.name] || ''}
                onChange={(e) => setNewData(prev => ({ ...prev, [newDataKey]: { ...prev[newDataKey], [field.name]: e.target.value } }))}
                rows={3}
                required={field.required}
              />
            ) : field.type === 'file' ? (
              <input
                type="file"
                className="form-control"
                accept={field.accept}
                onChange={(e) => setNewData(prev => ({ ...prev, [newDataKey]: { ...prev[newDataKey], [field.name]: e.target.files[0] } }))}
                required={field.required}
              />
            ) : field.type === 'checkbox' ? (
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id={`${newDataKey}-${field.name}`}
                  checked={newData[newDataKey]?.[field.name] || false}
                  onChange={(e) => setNewData(prev => ({ ...prev, [newDataKey]: { ...prev[newDataKey], [field.name]: e.target.checked } }))}
                />
                <label className="form-check-label" htmlFor={`${newDataKey}-${field.name}`}>{field.label}</label>
              </div>
            ) : field.type === 'select' ? (
              <select
                className="form-select"
                value={newData[newDataKey]?.[field.name] || ''}
                onChange={(e) => setNewData(prev => ({ ...prev, [newDataKey]: { ...prev[newDataKey], [field.name]: e.target.value } }))}
                required={field.required}
              >
                <option value="">Select {field.label}</option>
                {field.options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            ) : (
              <input
                type={field.type}
                className="form-control"
                placeholder={field.label}
                value={newData[newDataKey]?.[field.name] || ''}
                onChange={(e) => setNewData(prev => ({ ...prev, [newDataKey]: { ...prev[newDataKey], [field.name]: e.target.value } }))}
                required={field.required}
              />
            )}
          </div>
        ))}
      </div>
      <button type="submit" className="btn btn-primary w-100" disabled={loading}>
        {loading ? 'Adding...' : `Add ${newDataKey.charAt(0).toUpperCase() + newDataKey.slice(1)}`}
      </button>
    </form>
  );

  // Bar Chart Component
  const BarChart = ({ data, title }) => {
    if (!data || typeof data !== 'object') return null;
    const values = Object.values(data).map(v => v || 0);
    const maxValue = Math.max(...values, 1);
    return (
      <div className="bar-chart-container">
        <h5 className="chart-title">{title}</h5>
        <div className="bar-chart">
          {Object.entries(data).map(([label, value]) => {
            const safeValue = value || 0;
            return (
              <div key={label} className="bar-item">
                <div className="bar-label">{label}</div>
                <div className="bar-wrapper">
                  <div
                    className="bar-fill"
                    style={{ width: `${(safeValue / maxValue) * 100}%` }}
                  ></div>
                </div>
                <div className="bar-value">KES {safeValue.toLocaleString()}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderOverview = () => (
    <div className="dashboard-overview">
      <h2 className="dashboard-title">Dashboard Overview</h2>

      {/* Primary Analytics Cards */}
      <div className="analytics-cards">
        <div className="analytics-card visitors">
          <div className="card-icon">🚶</div>
          <div className="card-content">
            <h3>{analytics.totalVisitors}</h3>
            <p>Total Visitors</p>
          </div>
        </div>
        <div className="analytics-card members">
          <div className="card-icon">👥</div>
          <div className="card-content">
            <h3>{analytics.totalMembers}</h3>
            <p>Church Members</p>
          </div>
        </div>
        <div className="analytics-card sunday-school">
          <div className="card-icon">📚</div>
          <div className="card-content">
            <h3>{analytics.totalSundaySchool}</h3>
            <p>Sunday School</p>
          </div>
        </div>
        <div className="analytics-card baptized">
          <div className="card-icon">💧</div>
          <div className="card-content">
            <h3>{analytics.totalBaptized}</h3>
            <p>Total Baptized</p>
          </div>
        </div>
        <div className="analytics-card donations">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <h3>KES {analytics.totalDonations.toLocaleString()}</h3>
            <p>Total Contributions</p>
          </div>
        </div>
        <div className="analytics-card prayers">
          <div className="card-icon">🙏</div>
          <div className="card-content">
            <h3>{analytics.totalPrayers}</h3>
            <p>Prayer Requests</p>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        {/* Finance Charts */}
        <div className="col-md-6">
          <div className="chart-card">
            <h4>💰 Cash Reports by Category</h4>
            <BarChart
              data={{
                'Offerings': analytics.financeBreakdown.offerings,
                'Tithes': analytics.financeBreakdown.tithes,
                'Thanksgiving': analytics.financeBreakdown.thanksgiving,
                'Ministry Support': analytics.financeBreakdown.ministrySupport,
                'Other Contributions': analytics.financeBreakdown.otherContributions,
                'Paid Pledges': analytics.financeBreakdown.paidPledges
              }}
              title="Finance Breakdown"
            />
          </div>
        </div>

        {/* Donations by Method */}
        <div className="col-md-6">
          <div className="chart-card">
            <h4>💳 Donations by Payment Method</h4>
            <div className="donation-methods">
              {Object.keys(analytics.donationsByMethod).length === 0 ? (
                <p className="text-muted">No donations yet</p>
              ) : (
                Object.entries(analytics.donationsByMethod).map(([method, amount]) => (
                  <div key={method} className="method-item">
                    <span className="method-name">{method.toUpperCase()}</span>
                    <div className="method-bar">
                      <div
                        className="method-fill"
                        style={{ width: `${(amount / analytics.totalDonations) * 100}%` }}
                      ></div>
                    </div>
                    <span className="method-amount">KES {amount.toLocaleString()}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        {/* Recent Activity */}
        <div className="col-md-6">
          <div className="chart-card">
            <h4>📋 Recent Activity</h4>
            <div className="activity-list">
              {analytics.recentActivity.length === 0 ? (
                <p className="text-muted">No recent activity</p>
              ) : (
                analytics.recentActivity.map((activity, index) => (
                  <div key={index} className="activity-item">
                    <span className={`activity-type ${activity.type.toLowerCase()}`}>{activity.type}</span>
                    <span className="activity-title">{activity.title}</span>
                    <span className="activity-date">{activity.date ? new Date(activity.date).toLocaleDateString() : 'N/A'}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="col-md-6">
          <div className="chart-card">
            <h4>📊 Quick Stats</h4>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Total Events</span>
                <span className="stat-value">{analytics.totalEvents}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Sermons</span>
                <span className="stat-value">{analytics.totalSermons}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Live Streams</span>
                <span className="stat-value">{data.streams?.filter(s => s.is_live).length || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Gallery Items</span>
                <span className="stat-value">{analytics.totalGalleryItems}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Ministries</span>
                <span className="stat-value">{data.ministries?.length || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Feedback</span>
                <span className="stat-value">{data.feedback?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTable = (tabName, items) => {
    if (!items || items.length === 0) return <p className="text-muted">No items found.</p>;

    // Exclude internal keys
    const excludeKeys = ['id', 'created_at', 'updated_at', 'image', 'video', 'file', 'audio', 'receipt', 'proof_of_payment'];
    const headers = Object.keys(items[0]).filter(k => !excludeKeys.includes(k));

    return (
      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              {headers.map(h => <th key={h}>{h.replace(/_/g, ' ').toUpperCase()}</th>)}
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                {headers.map(h => (
                  <td key={`${item.id}-${h}`}>
                    {typeof item[h] === 'boolean' ? (item[h] ? 'Yes' : 'No') :
                      h.includes('date') || h.includes('time') ? new Date(item[h]).toLocaleString() :
                        item[h]}
                  </td>
                ))}
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(getEndpointUrl(tabName), item.id, tabName)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const getFormFields = (tab) => {
    const formConfigs = {
      events: [
        { name: 'title', type: 'text', label: 'Event Title', required: true },
        { name: 'date', type: 'datetime-local', label: 'Date & Time', required: true },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true, required: true },
        { name: 'image', type: 'file', accept: 'image/*', label: 'Upload Image' },
        { name: 'image_url', type: 'url', label: 'OR Paste Image URL' },
        { name: 'video', type: 'file', accept: 'video/*', label: 'Upload Video' },
        { name: 'video_url', type: 'url', label: 'OR Paste Video URL (YouTube, etc.)' }
      ],
      sermons: [
        { name: 'title', type: 'text', label: 'Sermon Title', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'text', type: 'textarea', label: 'Sermon Text', fullWidth: true },
        { name: 'audio', type: 'file', accept: 'audio/*', label: 'Audio' },
        { name: 'video', type: 'file', accept: 'video/*', label: 'Video' }
      ],
      gallery: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'category', type: 'text', label: 'Category' },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true, required: true },
        { name: 'tags', type: 'text', label: 'Tags (comma separated)' },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'image', type: 'file', accept: 'image/*', label: 'Image' },
        { name: 'video', type: 'file', accept: 'video/*', label: 'Video' }
      ],
      donations: [
        { name: 'amount', type: 'number', label: 'Amount (KES)', required: true },
        { name: 'donor_name', type: 'text', label: 'Donor Name' },
        { name: 'donor_email', type: 'email', label: 'Donor Email' },
        {
          name: 'payment_method', type: 'select', label: 'Payment Method', options: [
            { value: 'mpesa', label: 'M-Pesa' },
            { value: 'paypal', label: 'PayPal' },
            { value: 'stripe', label: 'Card' },
            { value: 'bank', label: 'Bank Transfer' }
          ]
        },
        {
          name: 'status', type: 'select', label: 'Status', options: [
            { value: 'pending', label: 'Pending' },
            { value: 'completed', label: 'Completed' },
            { value: 'failed', label: 'Failed' }
          ]
        }
      ],
      donationCategories: [
        { name: 'name', type: 'text', label: 'Category Name', required: true },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true },
        { name: 'target_amount', type: 'number', label: 'Target Amount (KES)' }
      ],
      streams: [
        { name: 'title', type: 'text', label: 'Stream Title', required: true },
        { name: 'video_url', type: 'text', label: 'YouTube/Video URL', required: true },
        { name: 'date', type: 'datetime-local', label: 'Date & Time', required: true },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true },
        { name: 'is_live', type: 'checkbox', label: 'Currently Live' }
      ],
      prayers: [
        { name: 'name', type: 'text', label: 'Name (Optional)' },
        { name: 'request', type: 'textarea', label: 'Prayer Request', fullWidth: true, required: true },
        { name: 'is_anonymous', type: 'checkbox', label: 'Anonymous' }
      ],
      news: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'content', type: 'textarea', label: 'Content', fullWidth: true, required: true },
        { name: 'image', type: 'file', accept: 'image/*', label: 'Upload Image' },
        { name: 'image_url', type: 'url', label: 'OR Paste Image URL' },
        { name: 'video', type: 'file', accept: 'video/*', label: 'Upload Video' },
        { name: 'video_url', type: 'url', label: 'OR Paste Video URL (YouTube, etc.)' }
      ],
      ministries: [
        { name: 'name', type: 'text', label: 'Ministry Name', required: true },
        { name: 'leader', type: 'text', label: 'Leader' },
        { name: 'meeting_time', type: 'text', label: 'Meeting Time' },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true }
      ],
      verses: [
        { name: 'reference', type: 'text', label: 'Reference (e.g., John 3:16)', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'verse_text', type: 'textarea', label: 'Verse Text', fullWidth: true, required: true }
      ],
      offerings: [
        { name: 'amount', type: 'number', label: 'Amount', required: true },
        { name: 'donor_name', type: 'text', label: 'Donor Name' },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'note', type: 'textarea', label: 'Note', fullWidth: true }
      ],
      rotas: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'details', type: 'textarea', label: 'Details', fullWidth: true }
      ],
      liturgical: [
        { name: 'name', type: 'text', label: 'Name', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'color', type: 'text', label: 'Liturgical Color' },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true }
      ],
      volunteers: [
        { name: 'title', type: 'text', label: 'Position/Role', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true }
      ],
      directory: [
        { name: 'name', type: 'text', label: 'Name', required: true },
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'phone', type: 'text', label: 'Phone' },
        { name: 'is_public', type: 'checkbox', label: 'Public Profile' }
      ],
      lectionary: [
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'old_testament', type: 'text', label: 'Old Testament Reading', required: true },
        { name: 'psalm', type: 'text', label: 'Psalm', required: true },
        { name: 'epistle', type: 'text', label: 'Epistle', required: true },
        { name: 'gospel', type: 'text', label: 'Gospel', required: true }
      ],
      notifications: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        {
          name: 'notification_type', type: 'select', label: 'Type', options: [
            { value: 'email', label: 'Email' },
            { value: 'sms', label: 'SMS' },
            { value: 'push', label: 'Push Notification' }
          ]
        },
        { name: 'message', type: 'textarea', label: 'Message', fullWidth: true, required: true }
      ],
      feedback: [
        { name: 'name', type: 'text', label: 'Name' },
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'message', type: 'textarea', label: 'Message', fullWidth: true, required: true }
      ],
      settings: [
        { name: 'key', type: 'text', label: 'Setting Key', required: true },
        { name: 'category', type: 'text', label: 'Category', required: true },
        { name: 'value', type: 'textarea', label: 'Value', fullWidth: true, required: true },
        { name: 'is_encrypted', type: 'checkbox', label: 'Encrypted' }
      ],
      members: [
        { name: 'phone', type: 'text', label: 'Phone' },
        { name: 'address', type: 'textarea', label: 'Address', fullWidth: true },
        { name: 'baptism_date', type: 'date', label: 'Baptism Date' }
      ],
      sermonNotes: [
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true },
        { name: 'file', type: 'file', accept: '.pdf', label: 'PDF File' }
      ],
      socialLinks: [
        {
          name: 'platform', type: 'select', label: 'Platform', options: [
            { value: 'facebook', label: 'Facebook' },
            { value: 'tiktok', label: 'TikTok' },
            { value: 'whatsapp', label: 'WhatsApp' },
            { value: 'instagram', label: 'Instagram' },
            { value: 'youtube', label: 'YouTube' },
            { value: 'email', label: 'Email' },
            { value: 'twitter', label: 'X (Twitter)' },
            { value: 'linkedin', label: 'LinkedIn' }
          ], required: true
        },
        { name: 'url', type: 'text', label: 'URL', required: true },
        { name: 'is_active', type: 'checkbox', label: 'Active' }
      ],
      // New Forms
      sundaySchool: [
        { name: 'student_name', type: 'text', label: 'Student Name', required: true },
        { name: 'parent_name', type: 'text', label: 'Parent Name', required: true },
        { name: 'parent_contact', type: 'text', label: 'Parent Contact', required: true },
        { name: 'age', type: 'number', label: 'Age', required: true },
        { name: 'class_level', type: 'text', label: 'Class Level', required: true }
      ],
      visitors: [
        { name: 'name', type: 'text', label: 'Name', required: true },
        { name: 'phone', type: 'text', label: 'Phone' },
        { name: 'visit_date', type: 'date', label: 'Visit Date', required: true },
        { name: 'purpose', type: 'textarea', label: 'Purpose', fullWidth: true },
        { name: 'follow_up_required', type: 'checkbox', label: 'Follow Up Required' }
      ],
      dedication: [
        { name: 'child_name', type: 'text', label: 'Child Name', required: true },
        { name: 'parent_names', type: 'text', label: 'Parent Names', required: true },
        { name: 'date_requested', type: 'date', label: 'Date Requested', required: true },
        { name: 'ceremony_date', type: 'date', label: 'Ceremony Date' },
        { name: 'is_approved', type: 'checkbox', label: 'Approved' }
      ],
      catechism: [
        { name: 'student_name', type: 'text', label: 'Student Name', required: true },
        { name: 'level', type: 'text', label: 'Level', required: true },
        { name: 'start_date', type: 'date', label: 'Start Date', required: true },
        { name: 'status', type: 'text', label: 'Status' }
      ],
      pledges: [
        { name: 'amount', type: 'number', label: 'Amount', required: true },
        { name: 'purpose', type: 'text', label: 'Purpose', required: true },
        { name: 'date_pledged', type: 'date', label: 'Date Pledged', required: true },
        { name: 'deadline', type: 'date', label: 'Deadline' },
        { name: 'is_fulfilled', type: 'checkbox', label: 'Fulfilled' }
      ],
      expenses: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'amount', type: 'number', label: 'Amount', required: true },
        { name: 'category', type: 'text', label: 'Category', required: true },
        { name: 'date_incurred', type: 'date', label: 'Date Incurred', required: true },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true },
        { name: 'receipt', type: 'file', accept: 'image/*,application/pdf', label: 'Receipt' }
      ],
      accounts: [
        { name: 'name', type: 'text', label: 'Account Name', required: true },
        { name: 'account_number', type: 'text', label: 'Account Number', required: true },
        { name: 'bank_name', type: 'text', label: 'Bank Name', required: true },
        { name: 'balance', type: 'number', label: 'Current Balance' }
      ],
      banks: [
        { name: 'name', type: 'text', label: 'Bank Name', required: true },
        { name: 'branch', type: 'text', label: 'Branch', required: true },
        { name: 'contact_person', type: 'text', label: 'Contact Person' },
        { name: 'phone', type: 'text', label: 'Phone' }
      ],
      assets: [
        { name: 'name', type: 'text', label: 'Asset Name', required: true },
        { name: 'category', type: 'select', label: 'Category', options: [], required: true }, // Needs dynamic options
        { name: 'purchase_date', type: 'date', label: 'Purchase Date', required: true },
        { name: 'cost', type: 'number', label: 'Cost', required: true },
        { name: 'condition', type: 'text', label: 'Condition', required: true },
        { name: 'location', type: 'text', label: 'Location', required: true },
        { name: 'serial_number', type: 'text', label: 'Serial Number' }
      ],
      assetCategories: [
        { name: 'name', type: 'text', label: 'Category Name', required: true }
      ],
      smsMessages: [
        { name: 'recipient_group', type: 'text', label: 'Recipient Group', required: true },
        { name: 'message', type: 'textarea', label: 'Message', fullWidth: true, required: true }
      ],
      meetings: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'date', type: 'datetime-local', label: 'Date & Time', required: true },
        { name: 'location', type: 'text', label: 'Location', required: true },
        { name: 'agenda', type: 'textarea', label: 'Agenda', fullWidth: true, required: true },
        { name: 'minutes', type: 'textarea', label: 'Minutes', fullWidth: true }
      ],
      subParishes: [
        { name: 'name', type: 'text', label: 'Name', required: true },
        { name: 'location', type: 'text', label: 'Location', required: true },
        { name: 'leader', type: 'text', label: 'Leader', required: true },
        { name: 'meeting_day', type: 'text', label: 'Meeting Day', required: true }
      ],
      jumuiyas: [
        { name: 'name', type: 'text', label: 'Name', required: true },
        { name: 'patron_saint', type: 'text', label: 'Patron Saint', required: true },
        { name: 'leader', type: 'text', label: 'Leader', required: true }
      ],
      servicePrograms: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'date', type: 'date', label: 'Date', required: true },
        { name: 'file', type: 'file', accept: '.pdf', label: 'Program PDF' }
      ],
      projects: [
        { name: 'name', type: 'text', label: 'Project Name', required: true },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true, required: true },
        { name: 'start_date', type: 'date', label: 'Start Date', required: true },
        { name: 'end_date', type: 'date', label: 'End Date' },
        { name: 'budget', type: 'number', label: 'Budget', required: true },
        {
          name: 'status', type: 'select', label: 'Status', options: [
            { value: 'Planned', label: 'Planned' },
            { value: 'In Progress', label: 'In Progress' },
            { value: 'Completed', label: 'Completed' }
          ]
        }
      ],
      weddings: [
        { name: 'groom_name', type: 'text', label: 'Groom Name', required: true },
        { name: 'bride_name', type: 'text', label: 'Bride Name', required: true },
        { name: 'wedding_date', type: 'date', label: 'Wedding Date', required: true },
        { name: 'status', type: 'text', label: 'Status' }
      ],
      jobOpportunities: [
        { name: 'title', type: 'text', label: 'Job Title', required: true },
        { name: 'description', type: 'textarea', label: 'Description', fullWidth: true, required: true },
        { name: 'requirements', type: 'textarea', label: 'Requirements', fullWidth: true, required: true },
        { name: 'deadline', type: 'date', label: 'Deadline', required: true },
        { name: 'is_active', type: 'checkbox', label: 'Active' }
      ],
      employees: [
        { name: 'full_name', type: 'text', label: 'Full Name', required: true },
        { name: 'position', type: 'text', label: 'Position', required: true },
        { name: 'email', type: 'email', label: 'Email', required: true },
        { name: 'phone', type: 'text', label: 'Phone', required: true },
        { name: 'hire_date', type: 'date', label: 'Hire Date', required: true },
        { name: 'salary', type: 'number', label: 'Salary', required: true },
        { name: 'is_active', type: 'checkbox', label: 'Active' }
      ],
      payroll: [
        { name: 'employee', type: 'select', label: 'Employee', options: [], required: true }, // Dynamic
        { name: 'month', type: 'date', label: 'Month', required: true },
        { name: 'basic_salary', type: 'number', label: 'Basic Salary', required: true },
        { name: 'allowances', type: 'number', label: 'Allowances' },
        { name: 'deductions', type: 'number', label: 'Deductions' },
        { name: 'net_salary', type: 'number', label: 'Net Salary', required: true },
        { name: 'is_paid', type: 'checkbox', label: 'Paid' }
      ],
      users: [
        { name: 'first_name', type: 'text', label: 'First Name' },
        { name: 'last_name', type: 'text', label: 'Last Name' },
        { name: 'email', type: 'email', label: 'Email', required: true },
        { name: 'password', type: 'password', label: 'Password (leave blank to keep current)' },
        { name: 'is_staff', type: 'checkbox', label: 'Is Admin' },
        { name: 'is_active', type: 'checkbox', label: 'Active' }
      ]
    };
    return formConfigs[tab] || [];
  };

  const getDataKey = (tab) => {
    const mapping = {
      events: 'event',
      sermons: 'sermon',
      rotas: 'rota',
      verses: 'verse',
      gallery: 'gallery',
      offerings: 'offering',
      prayers: 'prayer',
      liturgical: 'liturgical',
      news: 'news',
      volunteers: 'volunteer',
      streams: 'stream',
      directory: 'directory',
      ministries: 'ministry',
      lectionary: 'lectionary',
      sermonNotes: 'sermonNote',
      feedback: 'feedback',
      settings: 'setting',
      donations: 'donation',
      donationCategories: 'donationCategory',
      members: 'member',
      notifications: 'notification',
      socialLinks: 'socialLink',
      // New Mappings
      sundaySchool: 'sundaySchool',
      visitors: 'visitor',
      dedication: 'dedication',
      catechism: 'catechism',
      pledges: 'pledge',
      expenses: 'expense',
      accounts: 'account',
      banks: 'bank',
      assets: 'asset',
      assetCategories: 'assetCategory',
      smsMessages: 'smsMessage',
      meetings: 'meeting',
      subParishes: 'subParish',
      jumuiyas: 'jumuiya',
      servicePrograms: 'serviceProgram',
      projects: 'project',
      weddings: 'wedding',
      jobOpportunities: 'jobOpportunity',
      employees: 'employee',
      payroll: 'payroll',
      users: 'user'
    };
    return mapping[tab] || tab;
  };

  const formatTabName = (tab) => {
    const names = {
      sermonNotes: 'Sermon Notes',
      donationCategories: 'Donation Categories',
      sundaySchool: 'Sunday School',
      massIntention: 'Mass of Intention',
      familyDay: 'Family Day',
      otherContributions: 'Other Contributions',
      otherRevenue: 'Other Revenue',
      smsOutbox: 'SMS Outbox',
      sendSms: 'Send SMS',
      emailMessaging: 'Email Messaging',
      bibleQuote: 'Bible Quote & Inspirations',
      subParish: 'Sub Parish',
      servicePrograms: 'Service Programs',
      serviceAttendance: 'Service Attendance',
      churchProjects: 'Church Projects',
      weddingBells: 'Wedding Bells',
      jobOpportunity: 'Job & Intern Opportunity',
      visitors: 'Visitors Management',
      dedication: 'Children for Dedication',
      catechism: 'Catechism Registration',
      pledges: 'Pledges',
      expenses: 'Expenses',
      accounts: 'Accounts',
      banks: 'Banks',
      assets: 'Assets',
      assetCategories: 'Asset Categories',
      smsMessages: 'SMS Messages',
      meetings: 'Meetings',
      subParishes: 'Sub Parishes',
      jumuiyas: 'Jumuiyas',
      projects: 'Projects',
      weddings: 'Weddings',
      employees: 'Employees',
      payroll: 'Payroll',
      users: 'User Management',
      addEmployee: 'Add Employee',
      manageEmployee: 'Manage Employee',
      salariedEmployees: 'Salaried Employees',
      processedSalaries: 'Processed Salaries',
      advancedSalaries: 'Advanced Salaries',
      assetCategory: 'Asset Category',
      assetItem: 'Asset Item',
      assetStock: 'Asset Stock',
      takeStock: 'Take Stock',
      createAccounts: 'Create Accounts',
      manageAccounts: 'Manage Accounts',
      accountsSummary: 'Accounts Summary',
      chequeManager: 'Cheque Manager',
      budgetAllocation: 'Budget Allocation',
      pettyCash: 'Petty Cash',
      addBank: 'Add New Bank',
      manageBank: 'Manage Bank',
      manageChurch: 'Manage Church',
      addUser: 'Add User',
      manageUsers: 'Manage Users',
      colorSettings: 'Color Settings',
      emailConfig: 'Email Configuration',
      socialLinks: 'Social Links'
    };
    return names[tab] || tab.charAt(0).toUpperCase() + tab.slice(1).replace(/([A-Z])/g, ' $1');
  };

  const renderContent = () => {
    if (activeTab === 'overview') {
      return renderOverview();
    }

    // Admin Profile
    if (activeTab === 'adminProfile') {
      return (
        <div className="content-section">
          <h2 className="section-title">👤 My Profile</h2>
          <div className="form-container">
            <form onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              try {
                await api.put('/api/admin-profile/', newData.adminProfile);
                showMessage('success', 'Profile updated successfully!');
              } catch (err) {
                showMessage('error', err.response?.data?.detail || 'Failed to update profile');
              }
              setLoading(false);
            }} className="modern-form">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-control" value={newData.adminProfile.first_name}
                    onChange={(e) => setNewData(prev => ({ ...prev, adminProfile: { ...prev.adminProfile, first_name: e.target.value } }))} />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-control" value={newData.adminProfile.last_name}
                    onChange={(e) => setNewData(prev => ({ ...prev, adminProfile: { ...prev.adminProfile, last_name: e.target.value } }))} />
                </div>
                <div className="col-12 mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={newData.adminProfile.email}
                    onChange={(e) => setNewData(prev => ({ ...prev, adminProfile: { ...prev.adminProfile, email: e.target.value } }))} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
          </div>
        </div>
      );
    }

    // Change Password
    if (activeTab === 'changePassword') {
      return (
        <div className="content-section">
          <h2 className="section-title">🔑 Change Password</h2>
          <div className="form-container">
            <form onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              try {
                await api.post('/api/change-password/', newData.changePassword);
                showMessage('success', 'Password changed successfully!');
                setNewData(prev => ({ ...prev, changePassword: { old_password: '', new_password: '', confirm_password: '' } }));
              } catch (err) {
                showMessage('error', err.response?.data?.detail || 'Failed to change password');
              }
              setLoading(false);
            }} className="modern-form">
              <div className="mb-3">
                <label className="form-label">Current Password</label>
                <input type="password" className="form-control" required value={newData.changePassword.old_password}
                  onChange={(e) => setNewData(prev => ({ ...prev, changePassword: { ...prev.changePassword, old_password: e.target.value } }))} />
              </div>
              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input type="password" className="form-control" required minLength={8} value={newData.changePassword.new_password}
                  onChange={(e) => setNewData(prev => ({ ...prev, changePassword: { ...prev.changePassword, new_password: e.target.value } }))} />
              </div>
              <div className="mb-3">
                <label className="form-label">Confirm New Password</label>
                <input type="password" className="form-control" required value={newData.changePassword.confirm_password}
                  onChange={(e) => setNewData(prev => ({ ...prev, changePassword: { ...prev.changePassword, confirm_password: e.target.value } }))} />
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Changing...' : 'Change Password'}
              </button>
            </form>
          </div>
        </div>
      );
    }

    // Payment Settings
    if (activeTab === 'paymentSettings') {
      const savePaymentSettings = async (provider) => {
        setLoading(true);
        try {
          await api.post('/api/payment-settings/', {
            provider,
            settings: newData.paymentSettings[provider]
          });
          showMessage('success', `${provider.toUpperCase()} settings saved successfully!`);
        } catch (err) {
          showMessage('error', err.response?.data?.detail || 'Failed to save settings');
        }
        setLoading(false);
      };

      return (
        <div className="content-section">
          <h2 className="section-title">💳 Payment Settings</h2>

          {/* M-Pesa Settings */}
          <div className="form-container mb-4">
            <h4>📱 M-Pesa Configuration</h4>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Consumer Key</label>
                <input type="password" className="form-control" value={newData.paymentSettings.mpesa.consumer_key}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, mpesa: { ...prev.paymentSettings.mpesa, consumer_key: e.target.value } } }))} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Consumer Secret</label>
                <input type="password" className="form-control" value={newData.paymentSettings.mpesa.consumer_secret}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, mpesa: { ...prev.paymentSettings.mpesa, consumer_secret: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Shortcode</label>
                <input type="text" className="form-control" value={newData.paymentSettings.mpesa.shortcode}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, mpesa: { ...prev.paymentSettings.mpesa, shortcode: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Passkey</label>
                <input type="password" className="form-control" value={newData.paymentSettings.mpesa.passkey}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, mpesa: { ...prev.paymentSettings.mpesa, passkey: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Environment</label>
                <select className="form-select" value={newData.paymentSettings.mpesa.environment}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, mpesa: { ...prev.paymentSettings.mpesa, environment: e.target.value } } }))}>
                  <option value="sandbox">Sandbox</option>
                  <option value="production">Production</option>
                </select>
              </div>
              <div className="col-12 mb-3">
                <label className="form-label">Callback URL</label>
                <input type="url" className="form-control" value={newData.paymentSettings.mpesa.callback_url}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, mpesa: { ...prev.paymentSettings.mpesa, callback_url: e.target.value } } }))} />
              </div>
            </div>
            <button className="btn btn-success" onClick={() => savePaymentSettings('mpesa')} disabled={loading}>Save M-Pesa Settings</button>
          </div>

          {/* PayPal Settings */}
          <div className="form-container mb-4">
            <h4>💳 PayPal Configuration</h4>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Client ID</label>
                <input type="password" className="form-control" value={newData.paymentSettings.paypal.client_id}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, paypal: { ...prev.paymentSettings.paypal, client_id: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Client Secret</label>
                <input type="password" className="form-control" value={newData.paymentSettings.paypal.client_secret}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, paypal: { ...prev.paymentSettings.paypal, client_secret: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Mode</label>
                <select className="form-select" value={newData.paymentSettings.paypal.mode}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, paypal: { ...prev.paymentSettings.paypal, mode: e.target.value } } }))}>
                  <option value="sandbox">Sandbox</option>
                  <option value="live">Live</option>
                </select>
              </div>
            </div>
            <button className="btn btn-success" onClick={() => savePaymentSettings('paypal')} disabled={loading}>Save PayPal Settings</button>
          </div>

          {/* Stripe Settings */}
          <div className="form-container mb-4">
            <h4>💵 Stripe Configuration</h4>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Publishable Key</label>
                <input type="password" className="form-control" value={newData.paymentSettings.stripe.publishable_key}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, stripe: { ...prev.paymentSettings.stripe, publishable_key: e.target.value } } }))} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Secret Key</label>
                <input type="password" className="form-control" value={newData.paymentSettings.stripe.secret_key}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, stripe: { ...prev.paymentSettings.stripe, secret_key: e.target.value } } }))} />
              </div>
            </div>
            <button className="btn btn-success" onClick={() => savePaymentSettings('stripe')} disabled={loading}>Save Stripe Settings</button>
          </div>

          {/* Bank Transfer Settings */}
          <div className="form-container">
            <h4>🏦 Bank Transfer Configuration</h4>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Account Name</label>
                <input type="text" className="form-control" value={newData.paymentSettings.bank.account_name}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, bank: { ...prev.paymentSettings.bank, account_name: e.target.value } } }))} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Account Number</label>
                <input type="text" className="form-control" value={newData.paymentSettings.bank.account_number}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, bank: { ...prev.paymentSettings.bank, account_number: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Bank Name</label>
                <input type="text" className="form-control" value={newData.paymentSettings.bank.bank_name}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, bank: { ...prev.paymentSettings.bank, bank_name: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Branch</label>
                <input type="text" className="form-control" value={newData.paymentSettings.bank.branch}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, bank: { ...prev.paymentSettings.bank, branch: e.target.value } } }))} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Swift Code</label>
                <input type="text" className="form-control" value={newData.paymentSettings.bank.swift_code}
                  onChange={(e) => setNewData(prev => ({ ...prev, paymentSettings: { ...prev.paymentSettings, bank: { ...prev.paymentSettings.bank, swift_code: e.target.value } } }))} />
              </div>
            </div>
            <button className="btn btn-success" onClick={() => savePaymentSettings('bank')} disabled={loading}>Save Bank Settings</button>
          </div>
        </div>
      );
    }

    // Manage Church Settings
    if (activeTab === 'manageChurch') {
      return (
        <div className="content-section">
          <h2 className="section-title">⛪ Manage Church Settings</h2>

          <div className="form-container mb-4">
            <h4>📄 Church Information</h4>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Church Name</label>
                <input type="text" className="form-control" placeholder="Christ the King Catholic Church"
                  onChange={(e) => {
                    setNewData(prev => ({ ...prev, setting: { key: 'church_name', value: e.target.value, category: 'general' } }));
                  }} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Diocese</label>
                <input type="text" className="form-control" placeholder="Diocese Name"
                  onChange={(e) => {
                    setNewData(prev => ({ ...prev, setting: { key: 'diocese', value: e.target.value, category: 'general' } }));
                  }} />
              </div>
              <div className="col-12 mb-3">
                <label className="form-label">Address</label>
                <textarea className="form-control" rows={2} placeholder="Church Address"
                  onChange={(e) => {
                    setNewData(prev => ({ ...prev, setting: { key: 'church_address', value: e.target.value, category: 'general' } }));
                  }} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Phone Number</label>
                <input type="text" className="form-control" placeholder="+254 XXX XXX XXX"
                  onChange={(e) => {
                    setNewData(prev => ({ ...prev, setting: { key: 'church_phone', value: e.target.value, category: 'general' } }));
                  }} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="church@example.com"
                  onChange={(e) => {
                    setNewData(prev => ({ ...prev, setting: { key: 'church_email', value: e.target.value, category: 'general' } }));
                  }} />
              </div>
            </div>
            <button className="btn btn-primary" onClick={async () => {
              setLoading(true);
              try {
                await api.post('/api/settings/', newData.setting);
                showMessage('success', 'Church settings saved!');
              } catch (err) {
                showMessage('error', 'Failed to save settings');
              }
              setLoading(false);
            }} disabled={loading}>Save Church Settings</button>
          </div>

          <div className="form-container">
            <h4>⏰ Service Times</h4>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Sunday Mass</label>
                <input type="text" className="form-control" placeholder="8:00 AM, 10:00 AM, 12:00 PM" />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Daily Mass</label>
                <input type="text" className="form-control" placeholder="6:30 AM" />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Confession</label>
                <input type="text" className="form-control" placeholder="Saturday 4:00 PM - 5:00 PM" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Email Configuration
    if (activeTab === 'emailConfig') {
      return (
        <div className="content-section">
          <h2 className="section-title">✉️ Email Configuration</h2>

          <div className="form-container mb-4">
            <h4>📧 SMTP Settings</h4>
            <div className="alert alert-info">
              Configure your email server settings for sending notifications, announcements, and automated emails.
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">SMTP Host</label>
                <input type="text" className="form-control" placeholder="smtp.gmail.com" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">SMTP Port</label>
                <input type="number" className="form-control" placeholder="587" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Username</label>
                <input type="text" className="form-control" placeholder="your-email@gmail.com" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" placeholder="App Password" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">From Email</label>
                <input type="email" className="form-control" placeholder="noreply@church.com" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">From Name</label>
                <input type="text" className="form-control" placeholder="Christ the King Catholic Church" />
              </div>
              <div className="col-12 mb-3">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="useTls" defaultChecked />
                  <label className="form-check-label" htmlFor="useTls">Use TLS Encryption</label>
                </div>
              </div>
            </div>
            <button className="btn btn-primary" onClick={async () => {
              showMessage('success', 'Email configuration saved!');
            }} disabled={loading}>Save Email Configuration</button>

            <hr className="my-4" />

            <h5>📤 Test Email</h5>
            <div className="row">
              <div className="col-md-8 mb-3">
                <input type="email" className="form-control" placeholder="Enter test email address" />
              </div>
              <div className="col-md-4 mb-3">
                <button className="btn btn-outline-primary w-100">Send Test Email</button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Map certain tabs to existing data for unified view
    const tabMappings = {
      addEmployee: 'employees',
      manageEmployee: 'employees',
      salariedEmployees: 'employees',
      processedSalaries: 'payroll',
      advancedSalaries: 'payroll',
      deductions: 'payroll',
      allowance: 'payroll',
      assetCategory: 'assetCategories',
      assetItem: 'assets',
      assetStock: 'assets',
      takeStock: 'assets',
      createAccounts: 'accounts',
      manageAccounts: 'accounts',
      received: 'donations',
      payment: 'expenses',
      accountsSummary: 'accounts',
      chequeManager: 'accounts',
      budgetAllocation: 'accounts',
      pettyCash: 'expenses',
      addBank: 'banks',
      manageBank: 'banks',
      manageChurch: 'settings',
      addUser: 'users',
      manageUsers: 'users',
      smsOutbox: 'smsMessages',
      sendSms: 'smsMessages',
      emailMessaging: 'notifications',
      bibleQuote: 'verses',
      subParish: 'subParishes',
      jumuiya: 'jumuiyas',
      serviceAttendance: 'members',
      churchProjects: 'projects',
      weddingBells: 'weddings',
      jobOpportunity: 'jobOpportunities',
      lent: 'offerings',
      tithe: 'offerings',
      massIntention: 'offerings',
      familyDay: 'offerings',
      otherContributions: 'donations',
      otherRevenue: 'donations'
    };

    const effectiveTab = tabMappings[activeTab] || activeTab;

    return (
      <div className="content-section">
        <h2 className="section-title">{formatTabName(activeTab)} Management</h2>

        <div className="form-container">
          <h4>Add New {formatTabName(getDataKey(effectiveTab))}</h4>
          {renderForm(getEndpointUrl(effectiveTab), getDataKey(effectiveTab), effectiveTab, getFormFields(effectiveTab))}
        </div>

        <div className="items-section">
          <h4>Existing {formatTabName(effectiveTab)} ({data[effectiveTab]?.length || 0})</h4>
          {renderTable(effectiveTab, data[effectiveTab] || [])}
        </div>
      </div>
    );
  };


  return (
    <div className="admin-dashboard">
      {/* Toast Message */}
      {message.text && (
        <div className={`toast-message ${message.type}`}>
          {message.type === 'success' ? '✓' : '✕'} {message.text}
        </div>
      )}

      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>✝ Admin Portal</h3>
          <p>Christ the King Catholic</p>
        </div>

        <div className="sidebar-nav">
          <div className="sidebar-nav-items">
            {/* Overview Button */}
            <button
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <span className="nav-icon">📊</span> Overview
            </button>

            {/* Collapsible Sections */}
            {Object.entries(sidebarConfig).filter(([key]) => key !== 'overview').map(([sectionKey, section]) => (
              <div key={sectionKey} className="nav-section-group">
                <button
                  className={`nav-section-btn ${expandedSection === sectionKey ? 'expanded' : ''}`}
                  onClick={() => toggleSection(sectionKey)}
                >
                  <span className="nav-icon">{section.icon}</span>
                  {section.label}
                  <span className="expand-icon">{expandedSection === sectionKey ? '▼' : '▶'}</span>
                </button>
                {expandedSection === sectionKey && section.items && (
                  <div className="nav-sub-items">
                    {section.items.map(item => (
                      <button
                        key={item.key}
                        className={`nav-btn sub-item ${activeTab === item.key ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.key)}
                      >
                        <span className="nav-icon">{item.icon}</span> {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Logout Button - Now inside scrollable area */}
            <button className="nav-btn logout-btn" onClick={handleLogout}>
              <span className="nav-icon">🚪</span> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {loading && <div className="loading-overlay"><div className="spinner"></div></div>}
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
