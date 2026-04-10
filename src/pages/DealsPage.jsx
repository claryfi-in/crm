const columns = {
  Prospect: ['Helio Pay', 'NorthMint'],
  Qualified: ['Crest Ledger', 'Kite Treasury'],
  Proposal: ['Delta Bank Ops'],
  Won: ['Nova Retail']
};
export function DealsPage() {
  return (
    <section className="kanban-grid">
      {Object.entries(columns).map(([stage, cards]) => (
        <article key={stage} className="panel">
          <div className="panel-head"><h2>{stage}</h2><p>{cards.length} accounts</p></div>
          <div className="stack">{cards.map((card) => <div className="deal-card" key={card}><strong>{card}</strong><p>Next step: founder demo</p></div>)}</div>
        </article>
      ))}
    </section>
  );
}
