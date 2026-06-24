import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { meetings, ai } from '../api/client';
import { Sidebar } from '../components/Sidebar';
import { useToast, Toast } from '../components/Toast';
import { ArrowLeft, Zap, FileText, CheckCircle2, MessageSquare, Mail, Sparkles, Copy } from 'lucide-react';
import '../styles/NewMeeting.css';

const SAMPLE_TRANSCRIPT = `Manager: Good morning everyone. Let's discuss Q3 goals and deliverables.

Engineer A: I think we should prioritize the API refactor. It's been blocking us on performance.

Engineer B: Agreed. We also need to migrate to TypeScript across all services. That'll take about 2 sprints.

Manager: Good points. Let's allocate 60% capacity to the refactor and 30% to TypeScript. The remaining 10% is for bug fixes. I'm approving a $25,000 budget for cloud infrastructure upgrades. Sarah, can you lead the TypeScript migration?

Sarah: Yes, I'll handle it. I'll create a detailed timeline and share with everyone by Friday.

Manager: Perfect. Let's also plan to have a mid-Q3 check-in. Everyone should review the detailed roadmap and come prepared with risks and blockers.`;

export default function NewMeeting() {
  const [title, setTitle] = useState('');
  const [transcript, setTranscript] = useState('');
  const [summary, setSummary] = useState('');
  const [actionItems, setActionItems] = useState('');
  const [decisions, setDecisions] = useState('');
  const [followUpEmail, setFollowUpEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState('summary');
  const { toast, showToast } = useToast();
  const navigate = useNavigate();

  const handleLoadSample = () => {
    setTitle('Q3 Planning Session');
    setTranscript(SAMPLE_TRANSCRIPT);
    showToast('Sample transcript loaded', 'success');
  };

  const handleGenerateSummary = async () => {
    if (!title.trim()) {
      setError('Please enter a meeting title');
      return;
    }
    if (!transcript.trim()) {
      setError('Please enter a meeting transcript');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await ai.summarize(transcript);
      setSummary(response.data.shortSummary);
      setActionItems(response.data.actionItems.join('\n'));
      setDecisions(response.data.decisions.join('\n'));
      setFollowUpEmail(response.data.followUpEmail);
      setStep(2);
      setActiveTab('summary');
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMeeting = async () => {
    setError('');
    setLoading(true);

    try {
      await meetings.create(title, transcript, summary, actionItems, decisions, followUpEmail);
      showToast('Meeting saved successfully', 'success');
      setTimeout(() => navigate('/dashboard'), 500);
    } catch (err) {
      setError('Failed to save meeting. Please try again.');
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExportEmail = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(followUpEmail));
    element.setAttribute('download', `BriefIQ_Recap_${title.replace(/\s+/g, '_')}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast('Email exported', 'success');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to clipboard', 'success');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <div className="new-meeting-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="new-meeting-content">
        <div className="nm-header">
          <button className="btn-back" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="nm-step-indicator">
          <div className={`step ${step === 1 ? 'active' : 'completed'}`}>
            <div className="step-circle">1</div>
            <span>Upload Transcript</span>
          </div>
          <div className="step-connector"></div>
          <div className={`step ${step === 2 ? 'active' : ''}`}>
            <div className="step-circle">2</div>
            <span>Review Insights</span>
          </div>
        </div>

        {step === 1 ? (
          <div className="nm-workflow">
            <div className="workflow-intro">
              <div className="intro-badge">
                <Sparkles size={16} />
                AI-Powered Analysis
              </div>
              <h1>Transform Your Meeting Into Insights</h1>
              <p>Paste your transcript and let AI extract summaries, action items, and decisions</p>
            </div>

            <div className="workflow-split">
              <div className="workflow-left">
                <div className="input-section">
                  <div className="input-header">
                    <label>Meeting Title</label>
                  </div>
                  <input
                    type="text"
                    placeholder="e.g., Q3 Planning Session"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="title-input"
                  />
                </div>

                <div className="input-section">
                  <div className="input-header">
                    <label>Meeting Transcript</label>
                    <button className="btn-sample" onClick={handleLoadSample}>
                      Load Sample
                    </button>
                  </div>
                  <textarea
                    placeholder="Paste your meeting transcript here..."
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    className="transcript-input"
                  />
                  <p className="input-hint">
                    Include speaker names for better context
                  </p>
                </div>

                <button
                  className="btn-generate-large"
                  onClick={handleGenerateSummary}
                  disabled={loading || !title.trim() || !transcript.trim()}
                >
                  {loading ? (
                    <>
                      <div className="ai-loader">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Insights
                    </>
                  )}
                </button>
              </div>

              <div className="workflow-right">
                <div className="preview-card">
                  <div className="preview-header">
                    <Zap size={18} />
                    <span>AI Preview</span>
                  </div>
                  {!transcript.trim() ? (
                    <div className="empty-preview">
                      <div className="empty-preview-icon">✨</div>
                      <h3>No Transcript Yet</h3>
                      <p>Paste your meeting transcript on the left to see AI insights appear here in real-time</p>
                      <button className="btn-link" onClick={handleLoadSample}>
                        Try with sample →
                      </button>
                    </div>
                  ) : (
                    <div className="preview-content">
                      <div className="preview-stat">
                        <span className="stat-label">Words</span>
                        <span className="stat-value">{transcript.trim().split(/\s+/).length}</span>
                      </div>
                      <div className="preview-stat">
                        <span className="stat-label">Speakers</span>
                        <span className="stat-value">{new Set(transcript.match(/\w+:/g) || []).size}</span>
                      </div>
                      <div className="preview-stat">
                        <span className="stat-label">Duration</span>
                        <span className="stat-value">~{Math.ceil(transcript.trim().split(/\s+/).length / 150)} min</span>
                      </div>
                      <p className="preview-hint">Ready to generate insights →</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="nm-results-workflow">
            <div className="results-header-new">
              <div>
                <h1>{title}</h1>
                <p>Review and edit before saving to your library</p>
              </div>
            </div>

            <div className="results-tabs-new">
              <button
                className={`tab-new ${activeTab === 'summary' ? 'active' : ''}`}
                onClick={() => setActiveTab('summary')}
              >
                <FileText size={16} />
                Summary
              </button>
              <button
                className={`tab-new ${activeTab === 'actions' ? 'active' : ''}`}
                onClick={() => setActiveTab('actions')}
              >
                <CheckCircle2 size={16} />
                Actions
              </button>
              <button
                className={`tab-new ${activeTab === 'decisions' ? 'active' : ''}`}
                onClick={() => setActiveTab('decisions')}
              >
                <MessageSquare size={16} />
                Decisions
              </button>
              <button
                className={`tab-new ${activeTab === 'email' ? 'active' : ''}`}
                onClick={() => setActiveTab('email')}
              >
                <Mail size={16} />
                Email
              </button>
            </div>

            <div className="results-container">
              {activeTab === 'summary' && (
                <div className="result-card">
                  <div className="result-card-header">
                    <h3>Meeting Summary</h3>
                    <button
                      className="btn-copy-result"
                      onClick={() => copyToClipboard(summary)}
                      title="Copy to clipboard"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <textarea
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="result-textarea"
                  />
                </div>
              )}

              {activeTab === 'actions' && (
                <div className="result-card">
                  <div className="result-card-header">
                    <h3>Action Items</h3>
                    <button
                      className="btn-copy-result"
                      onClick={() => copyToClipboard(actionItems)}
                      title="Copy to clipboard"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <textarea
                    value={actionItems}
                    onChange={(e) => setActionItems(e.target.value)}
                    className="result-textarea"
                  />
                </div>
              )}

              {activeTab === 'decisions' && (
                <div className="result-card">
                  <div className="result-card-header">
                    <h3>Decisions</h3>
                    <button
                      className="btn-copy-result"
                      onClick={() => copyToClipboard(decisions)}
                      title="Copy to clipboard"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <textarea
                    value={decisions}
                    onChange={(e) => setDecisions(e.target.value)}
                    className="result-textarea"
                  />
                </div>
              )}

              {activeTab === 'email' && (
                <div className="result-card">
                  <div className="result-card-header">
                    <h3>Follow-up Email</h3>
                    <button
                      className="btn-copy-result"
                      onClick={() => copyToClipboard(followUpEmail)}
                      title="Copy to clipboard"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <textarea
                    value={followUpEmail}
                    onChange={(e) => setFollowUpEmail(e.target.value)}
                    className="result-textarea"
                  />
                </div>
              )}
            </div>

            <div className="results-actions-new">
              <button className="btn-secondary-new" onClick={() => setStep(1)}>
                <ArrowLeft size={16} />
                Edit Transcript
              </button>
              <button className="btn-secondary-new" onClick={handleExportEmail}>
                <Mail size={16} />
                Export Email
              </button>
              <button
                className="btn-primary-new"
                onClick={handleSaveMeeting}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="btn-spinner"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Zap size={16} />
                    Save Meeting
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      <Toast toast={toast} onClose={() => {}} />
    </div>
  );
}
