// Content for the 10 SMART B2B reels (source: SMART_B2B-KP deck, 2 Dec 2026).
// Scene types: hook, image, cards, flow, fibre, compare, stat, bars, quote, outro. d = seconds.
const REELS = [
  { slug: '01-meet-smart-b2b', title: 'Meet SMART B2B', scenes: [
    { type: 'hook', d: 4, kicker: 'TM · NETWORK KEDAH & PERLIS', lines: ['Quality from', 'Installation', { t: 'to Restoration.', o: 1 }],
      sub: 'Meet SMART B2B — the Quality Action & Monitoring Plan.' },
    { type: 'image', d: 4.5, kicker: 'BACK TO BASIC', title: 'Installation & restoration of drop fibre, done right.', src: 'hero', h: 560, contain: 1,
      sub: 'One plan to monitor workmanship from the pole to the customer’s router.' },
    { type: 'flow', d: 5, kicker: 'THE JOURNEY', title: 'Three stages, one standard', bottom: 1500, steps: [
      { t: 'Installation', s: 'Drop fibre to the premises', icon: 'tool' },
      { t: 'Quality Monitoring', s: 'Verify the work with evidence and data', icon: 'search' },
      { t: 'Restoration', s: 'Service recovery that fixes the root cause', icon: 'check', tone: 'g' }] },
    { type: 'cards', d: 5, kicker: 'THE GOALS', title: 'What SMART B2B sets out to do', items: [
      { t: 'Prevent service faults', icon: 'shield', tone: 'b' },
      { t: 'Ensure workmanship quality', icon: 'check', tone: 'o' },
      { t: 'Reduce repeat visits', icon: 'down', tone: 'b' },
      { t: 'Improve service reliability', icon: 'up', tone: 'g' }] },
    { type: 'outro', d: 4, next: 'Why closed jobs still fail' }] },

  { slug: '02-closed-is-not-quality', title: 'Work Completed ≠ Quality Delivered', scenes: [
    { type: 'hook', d: 3.8, lines: ['Job closed.', 'Problem solved?', { t: 'Not always.', o: 1 }] },
    { type: 'fibre', d: 6.5, kicker: 'CORE PROBLEM', title: 'Four gaps can hide behind a closed job',
      pins: ['Non-compliant materials', 'Poor termination', 'Unsatisfactory fibre reading', 'Incomplete root cause fix'] },
    { type: 'cards', d: 5, kicker: 'WHERE IT BREAKS', title: 'The process still has gaps in…', tone: 'r', items: [
      { t: 'Workmanship quality verification', icon: 'search', tone: 'r' },
      { t: 'Compliance with the Work Instruction (WI)', icon: 'doc', tone: 'r' },
      { t: 'Post-work monitoring', icon: 'pulse', tone: 'r' }] },
    { type: 'quote', d: 5, kicker: 'IN SHORT', lines: ['Without quality verification and post-work monitoring, closed jobs can still lead to',
      { t: 'repeated faults, higher cost and unhappy customers.', o: 1 }] },
    { type: 'outro', d: 4, next: 'The real cost of a weak job' }] },

  { slug: '03-real-cost', title: 'The Real Cost of a Weak Job', scenes: [
    { type: 'hook', d: 3.6, lines: ['One weak', 'termination.', { t: 'Six impacts.', o: 1 }] },
    { type: 'stat', d: 3.8, kicker: 'IMPACT 1', to: 30, unit: 'DAYS', label: 'Infant breakdown', sub: 'The service fails within 30 days of the job.' },
    { type: 'stat', d: 3.8, kicker: 'IMPACT 2', to: 90, unit: 'DAYS', label: 'Repeated fault', sub: 'The same fault returns within 90 days.' },
    { type: 'cards', d: 5.5, kicker: 'AND IT ADDS UP', title: 'The knock-on effects', items: [
      { t: 'Higher SFR', s: 'Service Fault Rate goes up', icon: 'up', tone: 'r' },
      { t: 'Repeated technical visits', s: 'More time and resources', icon: 'tool', tone: 'o' },
      { t: 'Higher operational cost', icon: 'coin', tone: 'o' },
      { t: 'Lower customer satisfaction', icon: 'sad', tone: 'r' }] },
    { type: 'outro', d: 4, next: 'The two critical control points' }] },

  { slug: '04-critical-points', title: 'Two Critical Control Points', scenes: [
    { type: 'hook', d: 3.5, lines: ['Where does', 'quality', { t: 'break down?', o: 1 }] },
    { type: 'flow', d: 6.5, kicker: 'THE RISK JOURNEY', title: 'From order to customer', tsize: 38, ssize: 28, steps: [
      { t: 'Installation order', icon: 'doc' },
      { t: 'Installer / Fulfilment', c: 'CRITICAL POINT 1', icon: 'warn' },
      { t: 'Service activated', icon: 'bolt' },
      { t: 'Assurance', c: 'CRITICAL POINT 2', icon: 'warn' },
      { t: 'Service restored', icon: 'check', tone: 'g' },
      { t: 'Customer experience', icon: 'smile', tone: 'g' }] },
    { type: 'cards', d: 5, kicker: 'CRITICAL POINT 1 · FULFILMENT', title: 'Works on day one, fails days later', tone: 'o', items: [
      { t: 'Fibre reading too close to the acceptance limit', icon: 'pulse' },
      { t: 'Weak termination', icon: 'warn' },
      { t: 'Untidy or improper drop fibre installation', icon: 'tool' }] },
    { type: 'cards', d: 5, kicker: 'CRITICAL POINT 2 · ASSURANCE', title: 'Restored, but not really fixed', tone: 'r', items: [
      { t: 'Symptom solved, root cause remains', icon: 'search' },
      { t: 'Partial or temporary repair', icon: 'tool' },
      { t: 'Same issue recurs as a repeated complaint', icon: 'sad' }] },
    { type: 'quote', d: 4.2, lines: ['SMART B2B moves the team from reactive complaint handling to', { t: 'preventive quality control.', o: 1 }] },
    { type: 'outro', d: 4, next: 'The 5 control stages' }] },

  { slug: '05-five-control-stages', title: 'Five Control Stages', scenes: [
    { type: 'hook', d: 3.5, lines: ['5 stages.', 'One', { t: 'end-to-end', o: 1 }, { t: 'journey.', o: 1 }], size: 116 },
    { type: 'flow', d: 10, kicker: 'THE SOLUTION', title: 'How SMART B2B closes the gaps', tsize: 38, ssize: 28, steps: [
      { t: 'Before work', s: 'Back to Basic training, approved materials, tool readiness' },
      { t: 'During work', s: 'Checklist by work type, cause code and resolution code' },
      { t: 'After work', s: 'VISE evidence, fibre reading and workmanship check' },
      { t: 'Post completion', s: 'Monitor fibre reading and fault history for 30/90 days' },
      { t: 'Corrective action', s: 'B2B audit, coaching, fix verification; SPINE if NC is confirmed', tone: 'o' }] },
    { type: 'outro', d: 4, next: 'The key change' }] },

  { slug: '06-key-change', title: 'The Key Change', scenes: [
    { type: 'hook', d: 3.5, lines: ['It’s not', 'about the', { t: 'photo.', o: 1 }] },
    { type: 'compare', d: 7.5, kicker: 'THE KEY CHANGE', title: 'A better question',
      bad: { label: 'NOT JUST ASKING', text: '“Has the technician submitted the photo in VISE?”' },
      good: { label: 'BUT ANSWERING', text: '“Do the evidence and data show the work complies with the WI, fixes the root cause and leaves no known risk?”' } },
    { type: 'cards', d: 6, kicker: 'INTEGRATED VIEW', title: 'One place for every job', tone: 'b', items: [
      { t: 'Job records', s: 'Order / CTT', icon: 'db' },
      { t: 'Evidence', s: 'Photos and fibre readings from VISE', icon: 'photo' },
      { t: 'Post-work performance', s: 'Fault history at 30 / 90 days', icon: 'pulse' },
      { t: 'Audit findings', s: 'From the B2B audit', icon: 'search', tone: 'o' }] },
    { type: 'quote', d: 4.5, size: 62, lines: ['VISE stays the system for evidence collection.', { t: 'SMART B2B brings it all together.', o: 1 }] },
    { type: 'outro', d: 4, next: 'The digital architecture' }] },

  { slug: '07-digital-architecture', title: 'Proposed Digital Architecture', scenes: [
    { type: 'hook', d: 3.5, lines: ['Built on', 'systems TM', { t: 'already uses.', o: 1 }] },
    { type: 'flow', d: 8, kicker: 'PROCESS FLOW', title: 'From field data to action', tsize: 38, ssize: 28, steps: [
      { t: 'TMForce', s: 'Field orders and jobs', icon: 'doc' },
      { t: 'VISE', s: 'Photos and fibre readings', icon: 'photo' },
      { t: 'ReDi', s: 'Performance, fault trends and KPIs', icon: 'up' },
      { t: 'PREVENTRA', s: 'Low readings and degradation risk', icon: 'pulse' },
      { t: 'SMART B2B', s: 'Digital quality control', icon: 'shield', tone: 'o' },
      { t: 'SPINE', s: 'Corrective action', icon: 'gear', tone: 'g' }] },
    { type: 'cards', d: 5.5, kicker: 'AUTOMATION ENGINE', title: 'Powered by Microsoft Power Platform', tone: 'b', items: [
      { t: 'SharePoint', s: 'Data collection', icon: 'db' },
      { t: 'Power Apps', s: 'ID matching and validation against the WI', icon: 'apps' },
      { t: 'Power Automate', s: 'Risk rules, alerts and notifications', icon: 'bolt', tone: 'o' }] },
    { type: 'cards', d: 6, kicker: 'DIGITAL QUALITY CONTROL', title: 'Four modules', items: [
      { t: 'Workmanship risk monitoring', icon: 'search' },
      { t: 'Infant breakdown watch', s: 'Within 30 days', icon: 'cal', tone: 'b' },
      { t: 'Repeat fault analysis', s: 'Within 90 days', icon: 'up', tone: 'r' },
      { t: 'Corrective action tracker', s: 'SMART B2B → SPINE', icon: 'check', tone: 'g' }] },
    { type: 'outro', d: 4, next: 'The audit & action workflow' }] },

  { slug: '08-audit-workflow', title: 'Audit & Action Workflow', scenes: [
    { type: 'hook', d: 3.5, lines: ['From', 'evidence', { t: 'to action.', o: 1 }] },
    { type: 'flow', d: 10, kicker: 'AUDIT & ACTION WORKFLOW', title: 'Six steps, fully traceable', tsize: 38, ssize: 28, steps: [
      { t: 'Data sources', s: 'ReDi, VISE and PREVENTRA', icon: 'db' },
      { t: 'SMART B2B · Power Apps', s: 'Brings the evidence together for each CTT or order', icon: 'apps' },
      { t: 'CFF audit', s: 'Checks every CTT or order against the WI', icon: 'search', tone: 'o' },
      { t: 'Compliance page', s: 'Shows the result, evidence and findings', icon: 'doc' },
      { t: 'Manager review', s: 'Chooses coaching or penalty when action is needed', icon: 'user' },
      { t: 'Automated email', s: 'Power Automate notifies the field team', icon: 'mail', tone: 'g' }] },
    { type: 'cards', d: 5, kicker: 'FIELD TEAM ACTION', title: 'Every finding leads somewhere', items: [
      { t: 'Coaching', s: 'Review the workmanship gap and apply the correct work instruction', icon: 'team', tone: 'g' },
      { t: 'Penalty', s: 'Through SPINE Community', icon: 'warn', tone: 'r' }] },
    { type: 'outro', d: 4, next: 'The results so far' }] },

  { slug: '09-results', title: 'Early Results: Kedah & Perlis', scenes: [
    { type: 'hook', d: 3.5, lines: ['The numbers', { t: 'are in.', o: 1 }], sub: 'SFR Kedah & Perlis · Initiative #6 Workmanship B2B' },
    { type: 'stat', d: 4.5, kicker: 'SEPTEMBER → OCTOBER 2026', from: 968, to: 715, label: 'Drop-fibre connector CTT',
      sub: 'Internal tickets, September vs October', badge: '−253 tickets', tone: 'g' },
    { type: 'stat', d: 4, kicker: 'MONTH ON MONTH', to: 26.1, fmt: v => v.toFixed(1), pre: '−', suf: '%', label: 'Fewer connector CTT', sub: 'in one month', tone: 'g' },
    { type: 'bars', d: 6.5, kicker: 'MONTHLY CTT TREND · 2026', title: 'October breaks the climb', hi: 9, peak: 8, avg: 262, avgLabel: 'H1 monthly average: 262',
      data: [['Jan', 271], ['Feb', 332], ['Mar', 116], ['Apr', 199], ['May', 314], ['Jun', 339], ['Jul', 633], ['Aug', 867], ['Sep', 968], ['Oct', 715]],
      bottom: 1340, note: 'October was still 2.7× the H1 average. The work continues.' },
    { type: 'stat', d: 4.5, kicker: 'OPERATIONAL IMPACT', to: 22517, pre: 'RM', label: 'Estimated restoration cost avoided', sub: '253 fewer tickets × RM89 per restoration', badgeTone: 'o' },
    { type: 'outro', d: 4, next: 'The team behind it' }] },

  { slug: '10-team-key-message', title: 'Do It Right the First Time', scenes: [
    { type: 'hook', d: 3.5, lines: ['Do it right', { t: 'the first time.', o: 1 }] },
    { type: 'quote', d: 5, kicker: 'KEY MESSAGE', size: 76, stagger: 0.45, lines: ['Do it right the first time.', 'Verify quality digitally.', { t: 'Prevent the next fault.', o: 1 }] },
    { type: 'cards', d: 5.5, kicker: 'BUSINESS VALUE', title: 'Three outcomes', items: [
      { t: 'Better service quality', s: 'Improve First Fix Right and cut avoidable interruptions', icon: 'star', tone: 'b' },
      { t: 'Lower operational costs', s: 'Fewer repeat visits and manual audits', icon: 'coin', tone: 'o' },
      { t: 'Higher customer satisfaction', s: 'Reliable installs, lasting restorations', icon: 'smile', tone: 'g' }] },
    { type: 'image', d: 5, kicker: 'PIONEER X', title: 'The SMART B2B team', src: 'team', h: 760, zoom: 1.0,
      sub: 'Network Kedah & Perlis' },
    { type: 'outro', d: 4.5, big: 'Thank you.', cta: '#SMARTB2B  ·  #BackToBasic' }] },
];
