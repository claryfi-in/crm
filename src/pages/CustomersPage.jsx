const customers = [
  ['Nimbus Capital', 'Live', 'Enterprise', '$4,200'],
  ['Alta Payments', 'Expansion', 'Growth', '$2,100'],
  ['Orion Foods', 'Onboarding', 'Starter', '$890'],
  ['Mela Commerce', 'At risk', 'Growth', '$1,450']
];
export function CustomersPage() {
  return (
    <section className="panel table-panel">
      <div className="panel-head"><h2>Customer ledger</h2><p>Accounts, lifecycle stage, and revenue band</p></div>
      <table>
        <thead><tr><th>Account</th><th>Status</th><th>Plan</th><th>MRR</th></tr></thead>
        <tbody>{customers.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </section>
  );
}
