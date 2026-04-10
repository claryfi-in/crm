export function SettingsPage() {
  return (
    <section className="settings-grid">
      <article className="panel">
        <div className="panel-head"><h2>Environment</h2><p>Frontend variables required for deployment</p></div>
        <ul className="plain-list">
          <li>VITE_SUPABASE_URL</li>
          <li>VITE_SUPABASE_ANON_KEY</li>
          <li>VITE_APP_ENV</li>
        </ul>
      </article>
      <article className="panel">
        <div className="panel-head"><h2>Launch checklist</h2><p>Operational readiness before go-live</p></div>
        <ul className="plain-list">
          <li>Enable RLS on all business tables</li>
          <li>Configure auth redirect URLs</li>
          <li>Seed admin organization and owner profile</li>
          <li>Connect error logging and analytics</li>
        </ul>
      </article>
    </section>
  );
}
