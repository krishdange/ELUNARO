import { useState } from 'react';
import { inquiryLink } from '../data/pages.js';

export default function Demos() {
  const [count, setCount] = useState('40');
  const [before, setBefore] = useState('3');
  const [after, setAfter] = useState('1');
  const [invoice, setInvoice] = useState('52');
  const valid = n => n !== '' && Number.isInteger(+n) && +n >= 0 && +n <= 100000;
  const change = count * (before - after);

  function quantity(label, value, set) {
    return <label>{label}
      <input type="number" inputMode="numeric" min="0" max="100000" value={value}
        onChange={e => set(e.target.value)} aria-invalid={!valid(value)} />
    </label>;
  }

  return (
    <div className="container section examples" id="work">
      <section id="calculator" className="pair">
        <div>
          <p className="section-kicker">01 / Time calculator</p>
          <h2>Is a change worth the effort?</h2>
          <p>Pick a repeated task such as copying an order. Include the time it takes to check the new entry. Change the sample numbers to see the difference over a week.</p>
          <p>These are estimates based on your inputs. Allow for setup, training and occasional corrections before deciding.</p>
          <a className="editorial-link" href="/insights/before-you-automate/">How to choose a task →</a>
        </div>
        <div className="tool">
          {quantity('Tasks each week', count, setCount)}
          {quantity('Minutes per task now', before, setBefore)}
          {quantity('Minutes after a change', after, setAfter)}
          <output>{[count, before, after].every(valid)
            ? change === 0 ? 'No change in weekly time.' : Math.abs(change).toLocaleString('en-US') + ' minutes ' + (change > 0 ? 'saved' : 'added') + ' per week'
            : 'Enter whole numbers from 0 to 100,000.'}</output>
        </div>
      </section>
      <section id="invoice" className="pair">
        <div>
          <p className="section-kicker">02 / Invoice check</p>
          <h2>Catch a mismatch before payment</h2>
          <p>Imagine you ordered 50 boxes. Change the quantity on the sample invoice to see when a buyer should check the delivery.</p>
          <p>This example checks quantity only. In a real purchase, staff would also check the supplier, price and delivery record before approving payment.</p>
          <a className="editorial-link" href={inquiryLink('automation')}>Discuss your invoice process →</a>
        </div>
        <div className="tool">
          <p>Purchase order <strong>50 boxes</strong></p>
          {quantity('Boxes on the invoice', invoice, setInvoice)}
          <output>{!valid(invoice) ? 'Enter a whole number from 0 to 100,000.' : +invoice === 50
            ? 'Quantity matches. Check the price next.'
            : 'Review needed. The invoice lists ' + Math.abs(invoice - 50) + (+invoice > 50 ? ' more' : ' fewer') + ' than ordered.'}</output>
        </div>
      </section>
    </div>
  );
}
