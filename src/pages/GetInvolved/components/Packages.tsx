import SectionHeading from '../../../components/ui/SectionHeading';
import { packages } from '../../../data/sponsors';
import { rupees } from '../../../utils/format';

export default function Packages() {
  return (
    <section className="section section--white">
      <div className="wrap">
        <SectionHeading title="Where your name goes" />
        <table className="results">
          <thead><tr><th scope="col">Sponsor</th><th scope="col">What you get</th><th scope="col">Amount</th></tr></thead>
          <tbody>
            {packages.map(({ name, placement, amount }) => (
              <tr key={name}>
                <td data-label="Sponsor"><b>{name}</b></td>
                <td data-label="What you get">{placement}</td>
                <td data-label="Amount">{amount === null ? 'TBA' : rupees(amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
