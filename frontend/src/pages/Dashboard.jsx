import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { meetings } from '../api/client';
import { Sidebar } from '../components/Sidebar';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useToast, Toast } from '../components/Toast';
import { Plus, FileText, CheckCircle, MessageSquare, Mail } from 'lucide-react';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [meetingsList, setMeetingsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const { toast, showToast } = useToast();
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName');

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      setLoading(true);
      const response = await meetings.getAll();
      setMeetingsList(response.data || []);
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to fetch meetings';
      setError(errorMsg);
      if (err.response?.status === 401) {
        handleLogout();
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
      await meetings.delete(deleteId);
      setMeetingsList(meetingsList.filter((m) => m.id !== deleteId));
      showToast('Meeting deleted', 'success');
    } catch (err) {
      showToast('Failed to delete meeting', 'error');
    } finally {
      setDeleteId(null);
    }
  };

  const calculateKPIs = () => {
    const totalActionItems = meetingsList.reduce((sum, m) => {
      return sum + (m.action_items ? m.action_items.split('\n').filter(Boolean).length : 0);
    }, 0);

    const totalDecisions = meetingsList.reduce((sum, m) => {
      return sum + (m.decisions ? m.decisions.split('\n').filter(Boolean).length : 0);
    }, 0);

    const followUpEmails = meetingsList.filter((m) => m.follow_up_email).length;

    return {
      meetings: meetingsList.length,
      actionItems: totalActionItems,
      decisions: totalDecisions,
      emails: followUpEmails,
    };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const kpis = calculateKPIs();
  const hasNoMeetings = !loading && meetingsList.length === 0;

  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="dashboard-content">
        <div className="dashboard-header">
          <div className="header-info">
            <h1>Welcome back, {userName}</h1>
            <p>Manage and analyze your meeting insights</p>
          </div>
          {!hasNoMeetings && (
            <Link to="/new-meeting" className="btn-create">
              <Plus size={18} />
              New Meeting
            </Link>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading your meetings...</p>
          </div>
        ) : hasNoMeetings ? (
          <div className="empty-state-card">
            <div className="empty-icon">
              <FileText size={48} />
            </div>
            <h2>Start capturing meeting insights</h2>
            <p>
              BriefIQ transforms your meeting transcripts into actionable insights.
              Paste a transcript, extract decisions and action items, and share
              professional recaps.
            </p>
            <div className="workflow-steps">
              <div className="step">
                <div className="step-number">1</div>
                <h4>Paste Transcript</h4>
                <p>Share your meeting notes</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h4>AI Extracts</h4>
                <p>Summary, decisions, actions</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h4>Save & Share</h4>
                <p>Export professional recaps</p>
              </div>
            </div>
            <Link to="/new-meeting" className="btn-primary-large">
              <Plus size={18} />
              Create Your First Meeting
            </Link>
          </div>
        ) : (
          <>
            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-icon meetings">
                  <FileText size={24} />
                </div>
                <div className="kpi-content">
                  <div className="kpi-value">{kpis.meetings}</div>
                  <div className="kpi-label">Total Meetings</div>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon actions">
                  <CheckCircle size={24} />
                </div>
                <div className="kpi-content">
                  <div className="kpi-value">{kpis.actionItems}</div>
                  <div className="kpi-label">Action Items</div>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon decisions">
                  <MessageSquare size={24} />
                </div>
                <div className="kpi-content">
                  <div className="kpi-value">{kpis.decisions}</div>
                  <div className="kpi-label">Decisions Made</div>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon emails">
                  <Mail size={24} />
                </div>
                <div className="kpi-content">
                  <div className="kpi-value">{kpis.emails}</div>
                  <div className="kpi-label">Follow-up Emails</div>
                </div>
              </div>
            </div>

            <div className="meetings-section">
              <div className="section-header">
                <h2>Recent Meetings</h2>
              </div>

              <div className="meetings-table">
                {meetingsList.map((meeting) => (
                  <div key={meeting.id} className="meeting-row">
                    <div className="meeting-info">
                      <h3>{meeting.title}</h3>
                      <p>{formatDate(meeting.created_at)}</p>
                    </div>
                    <div className="meeting-row-actions">
                      <Link to={`/meeting/${meeting.id}`} className="btn-view">
                        View
                      </Link>
                      <button
                        className="btn-delete"
                        onClick={() => setDeleteId(meeting.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      {deleteId && (
        <ConfirmDialog
          title="Delete Meeting?"
          message="This action cannot be undone. The meeting and all associated data will be permanently deleted."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteId(null)}
        />
      )}

      <Toast toast={toast} onClose={() => {}} />
    </div>
  );
}
