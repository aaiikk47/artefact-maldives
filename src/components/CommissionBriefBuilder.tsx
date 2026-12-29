import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Icons8Icon } from './Icons8Icon';
import { ARTEFACT_INFO } from '../data/artefact';

const TYPOLOGIES = [
  'Multi-Storey Residential Tower',
  'Island Hotel / Guesthouse',
  'Private Villa / Residence',
  'Restaurant, Café or Retail Interior',
  'Medical Clinic or Commercial',
] as const;

const LOCATIONS = [
  'Malé City',
  'Hulhumalé Phase 1 / 2',
  'Kaafu / Ari / Vaavu Island',
  'Addu City / Outer Atoll',
] as const;

const DELIVERABLES = [
  'Architectural Concept Design',
  'Interior & Furniture Design',
  '3D Visualization & Video',
  'Approval & Fire Safety Drawings',
  'Structural Engineering',
  'QS / BOQ & Cost Estimation',
  'Site Supervision / Management',
] as const;

export function CommissionBriefBuilder() {
  const [typology, setTypology] = useState<string>(TYPOLOGIES[0]);
  const [location, setLocation] = useState<string>(LOCATIONS[1]);
  const [storeys, setStoreys] = useState<string>('4 to 6 Storeys');
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([
    'Architectural Concept Design',
    '3D Visualization & Video',
    'Approval & Fire Safety Drawings',
  ]);

  const toggleDeliverable = (item: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const scopeList =
    selectedDeliverables.length > 0 ? selectedDeliverables.join(', ') : 'Initial Architectural Consultation';

  const briefText = `Hello Ahmed Ameel & Artefact Studio! I would like to discuss a new architectural commission:%0A- Project Typology: ${typology}%0A- Site Location: ${location}%0A- Approximate Scale: ${storeys}%0A- Required Deliverables (${selectedDeliverables.length}): ${scopeList}%0APlease let me know your availability for a consultation on Buruzu Magu or over call.`;

  const whatsappHref = `https://wa.me/${ARTEFACT_INFO.whatsappDigits}?text=${briefText}`;
  const mailtoHref = `mailto:${ARTEFACT_INFO.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${typology} (${location})`
  )}&body=${briefText}`;

  return (
    <div className="grid grid-cols-1 gap-8 bg-[var(--surface)] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
      <div className="lg:col-span-7">
        <h2
          id="commission-heading"
          className="text-[length:var(--step-head)] font-bold tracking-[-0.028em] text-[var(--ink)]"
        >
          Compose a project brief
        </h2>
        <p className="mt-4 max-w-[54ch] text-[length:var(--step-body)] text-[var(--ink)]">
          Define your typology, atoll location, scale, and required technical deliverables to send a structured brief directly to Principal Ahmed Ameel Shakeel.
        </p>

        {/* Typology */}
        <div className="mt-8">
          <p className="inline-flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
            <Icons8Icon name="building" color="c8a86b" size={16} />
            Project typology
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TYPOLOGIES.map((item) => {
              const active = typology === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTypology(item)}
                  aria-pressed={active}
                  className={`cursor-pointer px-4 py-2.5 text-[length:var(--step-small)] font-semibold ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'bg-[var(--surface-elevated)] text-[var(--ink)] hover:bg-[#31312d]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Location & Scale */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
              <Icons8Icon name="location" color="c8a86b" size={16} />
              Site location
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2">
              {LOCATIONS.map((loc) => {
                const active = location === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocation(loc)}
                    aria-pressed={active}
                    className={`cursor-pointer px-4 py-2.5 text-left text-[length:var(--step-small)] font-semibold ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'bg-[var(--surface-elevated)] text-[var(--ink)] hover:bg-[#31312d]'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="scale-select"
              className="inline-flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--muted)]"
            >
              <Icons8Icon name="ruler" color="c8a86b" size={16} />
              Building scale / storeys
            </label>
            <select
              id="scale-select"
              value={storeys}
              onChange={(e) => setStoreys(e.target.value)}
              className="mt-3 h-12 w-full bg-[var(--surface-elevated)] px-4 text-[length:var(--step-body)] text-[var(--ink)]"
            >
              <option value="Single Floor / Interior Fit-out">Single Floor / Interior Fit-out</option>
              <option value="2 to 3 Storeys (Villa / Guesthouse)">2 to 3 Storeys (Villa / Guesthouse)</option>
              <option value="4 to 6 Storeys">4 to 6 Storeys</option>
              <option value="7 to 10+ Storeys (Urban Tower)">7 to 10+ Storeys (Urban Tower)</option>
              <option value="Industrial / Warehouse">Industrial / Warehouse</option>
            </select>
          </div>
        </div>

        {/* Deliverables */}
        <div className="mt-7">
          <p className="inline-flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
            <Icons8Icon name="blueprint" color="c8a86b" size={16} />
            Required studio scope (select any)
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {DELIVERABLES.map((item) => {
              const active = selectedDeliverables.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleDeliverable(item)}
                  aria-pressed={active}
                  className={`cursor-pointer px-4 py-2.5 text-[length:var(--step-small)] font-semibold ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'bg-[var(--surface-elevated)] text-[var(--ink)] hover:bg-[#31312d]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Brief Summary Card */}
      <div className="flex flex-col justify-between bg-[var(--bg)] p-6 sm:p-8 lg:col-span-5">
        <div>
          <h3 className="text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
            Commission summary
          </h3>

          <dl className="mt-6 space-y-4 text-[length:var(--step-small)]">
            <div>
              <dt className="text-[var(--muted)]">Typology</dt>
              <dd className="mt-1 font-semibold text-[var(--ink)]">{typology}</dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Site & scale</dt>
              <dd className="mt-1 font-semibold text-[var(--ink)]">
                {location} · {storeys}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Selected scope ({selectedDeliverables.length})</dt>
              <dd className="mt-1 font-semibold text-[var(--accent)]">{scopeList}</dd>
            </div>
          </dl>

          <p className="mt-6 text-[length:var(--step-small)] text-[var(--muted)]">
            Consultations available Saturday to Thursday, 09:00 to 21:00 at H. Neeloafaru Hiyaa, 4th Floor, Buruzu Magu, Malé.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-gold flex h-14 w-full items-center justify-center gap-2 bg-[var(--accent)] px-5 text-[length:var(--step-body)] font-bold text-[var(--accent-ink)]"
          >
            <Icons8Icon name="whatsapp" color="111110" size={18} />
            Send brief on WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={mailtoHref}
            className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--surface-elevated)] px-5 text-[length:var(--step-small)] font-semibold text-[var(--ink)] hover:bg-[#31312d]"
          >
            <Icons8Icon name="mail" color="c8a86b" size={16} />
            Email {ARTEFACT_INFO.email}
          </a>
        </div>
      </div>
    </div>
  );
}
