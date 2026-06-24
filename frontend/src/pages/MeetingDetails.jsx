import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { meetings } from '../api/client';
import { Sidebar } from '../components/Sidebar';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useToast, Toast } from '../components/Toast';
import { ArrowLeft, Copy, Download, Trash2, CheckCircle, MessageSquare, Mail } from 'lucide-react';
import '../styles/MeetingDetails.css';

export default function MeetingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meeting, setMeeting] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [copiedSection, setCopiedSection] = useState(null);
  const { toast, showToast } = useToast();

  useEffect(() => {
    fetchMeeting();
  }, [id]);

  const fetchMeeting = async () => {
    try {
      setLoading(true);
      const response = await meetings.getById(id);
      setMeeting(response.data);
    } catch (err) {
      setError('Failed to fetch meeting');
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const handleDeleteConfirm = async () => {
    try {
      await meetings.delete(id);
      showToast('Meeting deleted', 'success');
      setTimeout(() => navigate('/dashboard'), 500);
    } catch (err) {
      showToast('Failed to delete meeting', 'error');
    }
  };

  const handleCopySection = (text, section) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleExportEmail = () => {
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(meeting.follow_up_email)
    );
    element.setAttribute('download', `BriefIQ_Recap_${meeting.title.replace(/\s+/g, '_')}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast('Email exported', 'success');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="md-layout">
        <Sidebar onLogout={handleLogout} />
        <main className="md-content">
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading meeting...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !meeting) {
    return (
      <div className="md-layout">
        <Sidebar onLogout={handleLogout} />
        <main className="md-content">
          <div className="error-message">{error || 'Meeting not found'}</div>
        </main>
      </div>
    );
  }

  return (
    <div className="md-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="md-content">
        <div className="md-header">
          <button className="btn-back" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={18} />
            Back
          </button>
          <div className="md-header-info">
            <h1>{meeting.title}</h1>
            <p className="md-date">{formatDate(meeting.created_at)}</p>
          </div>
        </div>

        <div className="md-grid">
          <div className="detail-card">
            <div className="card-header">
              <h3>Summary</h3>
              <button
                className="btn-copy"
                onClick={() => handleCopySection(meeting.summary, 'summary')}
                title="Copy to clipboard"
              >
                <Copy size={16} />
                {copiedSection === 'summary' ? 'Copied' : ''}
              </button>
            </div>
            <p className="card-content">{meeting.summary}</p>
          </div>

          <div className="detail-card">
            <div className="card-header">
              <div className="card-title-with-icon">
                <CheckCircle size={18} />
                <h3>Action Items</h3>
              </div>
              <button
                className="btn-copy"
                onClick={() => handleCopySection(meeting.action_items || '', 'actions')}
                title="Copy to clipboard"
              >
                <Copy size={16} />
                {copiedSection === 'actions' ? 'Copied' : ''}
              </button>
            </div>
            <ul className="card-list">
              {meeting.action_items?.split('\n').map((item, idx) =>
                item.trim() ? (
                  <li key={idx}>
                    <span className="bullet">→</span>
                    {item.trim()}
                  </li>
                ) : null
              )}
            </ul>
          </div>

          <div className="detail-card">
            <div className="card-header">
              <div className="card-title-with-icon">
                <MessageSquare size={18} />
                <h3>Decisions</h3>
              </div>
              <button
                className="btn-copy"
                onClick={() => handleCopySection(meeting.decisions || '', 'decisions')}
                title="Copy to clipboard"
              >
                <Copy size={16} />
                {copiedSection === 'decisions' ? 'Copied' : ''}
              </button>
            </div>
            <ul className="card-list">
              {meeting.decisions?.split('\n').map((decision, idx) =>
                decision.trim() ? (
                  <li key={idx}>
                    <span className="bullet">✓</span>
                    {decision.trim()}
                  </li>
                ) : null
              )}
            </ul>
          </div>

          <div className="detail-card">
            <div className="card-header">
              <div className="card-title-with-icon">
                <Mail size={18} />
                <h3>Follow-up Email</h3>
              </div>
              <button
                className="btn-copy"
                onClick={() => handleCopySection(meeting.follow_up_email || '', 'email')}
                title="Copy to clipboard"
              >
                <Copy size={16} />
                {copiedSection === 'email' ? 'Copied' : ''}
              </button>
            </div>
            <div className="email-preview">
              {meeting.follow_up_email}
            </div>
          </div>

          <div className="detail-card full-width">
            <div className="card-header">
              <h3>Original Transcript</h3>
            </div>
            <div className="transcript-preview">
              {meeting.transcript}
            </div>
          </div>
        </div>

        <div className="md-actions">
          <button className="btn-secondary" onClick={handleExportEmail}>
            <Download size={16} />
            Export Email
          </button>
          <button
            className="btn-danger"
            onClick={() => setDeleteConfirm(true)}
          >
            <Trash2 size={16} />
            Delete Meeting
          </button>
        </div>
      </main>

      {deleteConfirm && (
        <ConfirmDialog
          title="Delete Meeting?"
          message="This action cannot be undone. The meeting and all associated data will be permanently deleted."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteConfirm(false)}
        />
      )}

      <Toast toast={toast} onClose={() => {}} />
    </div>
  );
}
