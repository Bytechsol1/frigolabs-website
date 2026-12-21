// Keep the poster at its original coordinates and frame only the device.
export function Device({ className }: { className: string }) {
  const clipId = className + '-outline';
  return (
    <svg className={className} viewBox="295 485 392 704" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <path d="M404 843 L390 837 Q381 835 375 820 C342 752 321 698 345 624 C365 548 432 489 509 489 Q560 488 605 522 C664 558 685 609 681 666 Q678 729 633 777 L531 871 Q523 881 492 870 L385 1178 C378 1199 294 1168 300 1150 Z" />
        </clipPath>
      </defs>
      <image href="/images/frigo-flow.jpg" width="941" height="1672" clipPath={`url(#${clipId})`} />
    </svg>
  );
}

const stages: [string, string, string, string][] = [
  ['01', 'Patient enrolled', 'John Miller · Comprehensive Panel', 'stage__card--1'],
  ['02', 'Kit delivered', 'Collection kit · Tracking active', 'stage__card--2'],
  ['03', 'Lab processing', 'Sample received at partner lab', 'stage__card--3'],
  ['04', 'Results available', 'Physician-reviewed · Ready for clinic', 'stage__card--4'],
];

const flowPath = 'M 40 130 C 200 130 220 390 380 390 C 470 390 500 280 600 280 C 700 280 730 130 860 130 C 1000 130 1000 390 1160 390';

/** Hero "stage": the device at the centre of the clinic workflow. */
export function HeroStage() {
  return (
    <div className="stage" role="img" aria-label="Frigo Flow collection device at the centre of the clinic workflow: patient enrolled, kit delivered, lab processing, results available">
      <svg className="stage__flow" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="flow-fade" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".12" stopColor="#fff" stopOpacity=".22" />
            <stop offset=".88" stopColor="#fff" stopOpacity=".22" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={flowPath} className="stage__line" stroke="url(#flow-fade)" />
        <path d={flowPath} className="stage__pulse" pathLength={1000} />
      </svg>
      <div className="stage__pedestal" />
      <div className="stage__product">
        <Device className="stage__device" />
      </div>
      {stages.map(([num, title, sub, mod]) => (
        <div key={num} className={`stage__card ${mod}`}>
          <span className="stage__num">{num}</span>
          <span><b>{title}</b><small>{sub}</small></span>
          {num === '04' ? <span className="stage__live" /> : <span className="stage__tick" />}
        </div>
      ))}
    </div>
  );
}
