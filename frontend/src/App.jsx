import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Command,
  LayoutDashboard,
  MessageCircle,
  MoreHorizontal,
  Search,
  Settings2,
  Sparkles,
  UsersRound,
  Workflow,
  Zap,
} from "lucide-react";
import "./App.css";

const workflows = [
  {
    number: "01",
    title: "Welcome every new lead",
    description:
      "Reply in seconds, capture what they need, and keep the conversation moving.",
    icon: MessageCircle,
    trigger: "New WhatsApp message",
    action: "Create CRM contact",
  },
  {
    number: "02",
    title: "Follow up at the right time",
    description:
      "Nudge interested customers automatically, while the context is still fresh.",
    icon: Clock3,
    trigger: "No reply in 24 hours",
    action: "Send a gentle follow-up",
  },
  {
    number: "03",
    title: "Keep your team in sync",
    description:
      "Route conversations to the right person and give everyone the full picture.",
    icon: UsersRound,
    trigger: "Lead asks for a quote",
    action: "Assign to sales team",
  },
];

function App() {
  const [activeWorkflows, setActiveWorkflows] = useState([true, true, false]);
  const [notice, setNotice] = useState("");

  const toggleWorkflow = (index) => {
    setActiveWorkflows((current) =>
      current.map((isActive, item) => (item === index ? !isActive : isActive)),
    );
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Converzi home">
          <span className="brand-mark">
            <Workflow size={19} strokeWidth={2.5} />
          </span>
          <span>converzi</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#workflows">Workflows</a>
          <a href="#why-converzi">Why Converzi</a>
        </nav>
        <a className="header-cta" href="#workflows">
          Explore the platform <ArrowUpRight size={15} />
        </a>
      </header>

      <main id="top">
        <section className="hero-section" id="platform">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> WHATSAPP, MEET YOUR CRM
            </div>
            <h1>
              Good conversations.
              <br />
              <span>Nothing forgotten.</span>
            </h1>
            <p className="hero-description">
              Converzi brings your WhatsApp and CRM together, so every new lead
              gets a thoughtful reply and every next step happens on time.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#workflows">
                See what you can automate <ArrowRight size={17} />
              </a>
              <a className="button button-quiet" href="#why-converzi">
                <span className="play-mark">
                  <ArrowDown size={14} />
                </span>{" "}
                Take a quick look
              </a>
            </div>
            <div className="hero-note">
              <span className="note-check">
                <Check size={12} />
              </span>{" "}
              Built for the conversations that grow your business
            </div>
          </div>

          <div
            className="product-stage"
            aria-label="Preview of a CRM and WhatsApp conversation dashboard"
          >
            <div className="stage-orbit orbit-one" />
            <div className="stage-orbit orbit-two" />
            <div className="dashboard-window">
              <div className="window-bar">
                <div className="window-brand">
                  <span className="mini-mark">
                    <Workflow size={13} />
                  </span>{" "}
                  converzi
                </div>
                <div className="window-controls">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="dashboard-body">
                <aside className="dashboard-rail" aria-hidden="true">
                  <div className="rail-avatar">C</div>
                  <LayoutDashboard size={16} className="rail-selected" />
                  <MessageCircle size={16} />
                  <UsersRound size={16} />
                  <Settings2 size={16} />
                </aside>
                <div className="dashboard-content">
                  <div className="dash-topline">
                    <div>
                      <span className="dash-kicker">MONDAY, MAY 19</span>
                      <h2>Your conversations</h2>
                    </div>
                    <button
                      className="icon-button"
                      type="button"
                      aria-label="Search"
                    >
                      <Search size={15} />
                    </button>
                  </div>
                  <div className="dash-stats">
                    <div className="dash-stat">
                      <span>New leads</span>
                      <strong>
                        28 <small>+12%</small>
                      </strong>
                    </div>
                    <div className="dash-stat">
                      <span>Replied</span>
                      <strong>
                        24 <small className="stat-muted">today</small>
                      </strong>
                    </div>
                    <div className="dash-stat">
                      <span>Follow-ups</span>
                      <strong>
                        06 <span className="stat-pulse" />
                      </strong>
                    </div>
                  </div>
                  <div className="inbox-preview">
                    <div className="inbox-heading">
                      <span>RECENT ACTIVITY</span>
                      <button type="button" aria-label="More options">
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                    <div className="conversation-row">
                      <div className="contact-avatar contact-peach">AM</div>
                      <div className="conversation-copy">
                        <strong>Amara Mensah</strong>
                        <span>Hi, can I get a quote for...</span>
                      </div>
                      <span className="conversation-time">now</span>
                    </div>
                    <div className="conversation-row">
                      <div className="contact-avatar contact-blue">JL</div>
                      <div className="conversation-copy">
                        <strong>Jordan Lee</strong>
                        <span>Thanks, that works for me!</span>
                      </div>
                      <span className="conversation-time">12m</span>
                    </div>
                  </div>
                  <div className="automation-toast">
                    <span className="toast-icon">
                      <Zap size={14} fill="currentColor" />
                    </span>
                    <span>
                      <strong>Follow-up sent</strong>
                      <small>Amara was added to your CRM</small>
                    </span>
                    <Check size={15} className="toast-check" />
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-label label-whatsapp">
              <span className="whatsapp-dot">
                <MessageCircle size={15} />
              </span>
              <span>
                <strong>WhatsApp channel</strong>
                <small>Connection preview</small>
              </span>
              <span className="live-dot" />
            </div>
            <div className="floating-label label-workflow">
              <span className="workflow-icon">
                <Sparkles size={16} />
              </span>
              <span>
                <strong>Smart workflow</strong>
                <small>New lead → instant reply</small>
              </span>
            </div>
            <div className="stage-caption">
              <span className="caption-line" /> YOUR WHOLE CUSTOMER JOURNEY, IN
              ONE PLACE
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Platform benefits">
          <p>
            LESS TAB-SWITCHING, MORE <span>REAL CONNECTION</span>
          </p>
          <div className="trust-items">
            <span>
              <Check size={14} /> One shared inbox
            </span>
            <span>
              <Check size={14} /> Follow-ups on time
            </span>
            <span>
              <Check size={14} /> A CRM that stays current
            </span>
          </div>
        </section>

        <section className="workflow-section" id="workflows">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow">
                <span className="eyebrow-dot" /> MAKE THE EVERYDAY AUTOMATIC
              </div>
              <h2>
                Small moments.
                <br />
                <span>Handled beautifully.</span>
              </h2>
            </div>
            <p>
              Set up simple rules for the moments that matter. Your team stays
              personal; Converzi takes care of the busywork around it.
            </p>
          </div>
          <div className="workflow-grid">
            {workflows.map((workflow, index) => {
              const Icon = workflow.icon;
              const isActive = activeWorkflows[index];
              return (
                <article
                  className={`workflow-card${isActive ? " is-active" : ""}`}
                  key={workflow.number}
                >
                  <div className="workflow-card-top">
                    <span className="workflow-number">{workflow.number}</span>
                    <button
                      className={`switch${isActive ? " switch-on" : ""}`}
                      type="button"
                      role="switch"
                      aria-checked={isActive}
                      aria-label={`${isActive ? "Pause" : "Activate"} ${workflow.title}`}
                      onClick={() => toggleWorkflow(index)}
                    >
                      <span />
                    </button>
                  </div>
                  <div className="workflow-icon-large">
                    <Icon size={20} />
                  </div>
                  <h3>{workflow.title}</h3>
                  <p>{workflow.description}</p>
                  <div className="recipe-flow">
                    <span>
                      <small>WHEN</small>
                      {workflow.trigger}
                    </span>
                    <ArrowRight size={14} />
                    <span>
                      <small>THEN</small>
                      {workflow.action}
                    </span>
                  </div>
                  <div className="workflow-card-footer">
                    <span
                      className={`status-dot${isActive ? " status-live" : ""}`}
                    />
                    {isActive ? "Ready to run" : "Paused"}
                    <ChevronDown size={14} />
                  </div>
                </article>
              );
            })}
          </div>
          <div className="workflow-footnote">
            <span>
              <Sparkles size={15} /> Your team stays in control
            </span>
            <span>Turn each workflow on or off whenever you need.</span>
          </div>
        </section>

        <section className="closing-section" id="why-converzi">
          <div className="closing-icon">
            <Command size={19} />
          </div>
          <div>
            <div className="eyebrow closing-eyebrow">
              A CALMER WAY TO KEEP UP
            </div>
            <h2>
              Be there for every customer.
              <br />
              <span>Without doing it all by hand.</span>
            </h2>
          </div>
          <button
            className="button button-light"
            type="button"
            onClick={() =>
              setNotice(
                "WhatsApp connection is a preview. Add your WhatsApp Business API credentials to enable it.",
              )
            }
          >
            Connect WhatsApp <ArrowUpRight size={16} />
          </button>
          {notice && (
            <p className="notice-message" role="status">
              {notice}
            </p>
          )}
          <div className="closing-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            <Workflow size={17} strokeWidth={2.5} />
          </span>
          <span>converzi</span>
        </a>
        <span>Make every conversation count.</span>
        <span className="footer-right">
          WhatsApp CRM automation <span className="footer-separator">/</span> ©
          2026 Converzi
        </span>
      </footer>
    </div>
  );
}

export default App;
