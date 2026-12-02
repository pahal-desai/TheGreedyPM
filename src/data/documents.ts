export type DocumentType =
  | 'Supreme Court Judgment'
  | 'Parliamentary Record'
  | 'Government Document'
  | 'Regulatory Filing'
  | 'Press Release'
  | 'Original Interview'
  | 'Research Paper';

export interface PrimaryDocument {
  id: string;
  title: string;
  institution: string;
  date: string;
  docType: DocumentType;
  explanation: string;
  sourceUrl: string;
  downloadUrl?: string;
  relatedInvestigationSlug: string;
  relatedInvestigationTitle: string;
}

export const DOCUMENT_TYPES: DocumentType[] = [
  'Supreme Court Judgment',
  'Parliamentary Record',
  'Government Document',
  'Regulatory Filing',
  'Press Release',
  'Original Interview',
  'Research Paper',
];

export const primaryDocuments: PrimaryDocument[] = [
  {
    id: 'doc-eb-2024',
    title: 'Association for Democratic Reforms & Anr. v. Union of India — Electoral Bonds Judgment',
    institution: 'Supreme Court of India (5-Judge Constitution Bench)',
    date: '2024-02-15',
    docType: 'Supreme Court Judgment',
    explanation:
      'Unanimous Constitution Bench judgment striking down the 2018 Electoral Bonds Scheme and Finance Act, 2017 amendments as unconstitutional violations of Article 19(1)(a), and ordering SBI donor disclosure.',
    sourceUrl: 'https://api.sci.gov.in/supremecourt/2017/27935/27935_2017_1_1501_50573_Judgement_15-Feb-2024.pdf',
    downloadUrl: 'https://api.sci.gov.in/supremecourt/2017/27935/27935_2017_1_1501_50573_Judgement_15-Feb-2024.pdf',
    relatedInvestigationSlug: 'electoral-bonds',
    relatedInvestigationTitle: 'Electoral Bonds: Anonymous Corporate Money and the 2024 Supreme Court Verdict',
  },
  {
    id: 'doc-zakia-2022',
    title: 'Zakia Ahsan Jafri v. State of Gujarat & Anr. — Criminal Appeal Judgment',
    institution: 'Supreme Court of India (3-Judge Bench)',
    date: '2022-06-24',
    docType: 'Supreme Court Judgment',
    explanation:
      'Full judgment dismissing Zakia Jafri\'s challenge to the SIT closure report, distinguishing localised law-and-order failures from criminal conspiracy under Section 120B IPC.',
    sourceUrl: 'https://www.livelaw.in/pdf_upload/558-zakia-ahsan-jafri-v-state-of-gujarat-24-june-2022-423323.pdf',
    downloadUrl: 'https://www.livelaw.in/pdf_upload/558-zakia-ahsan-jafri-v-state-of-gujarat-24-june-2022-423323.pdf',
    relatedInvestigationSlug: 'gujarat-2002',
    relatedInvestigationTitle: 'Gujarat 2002: Historical Record, Allegations, SIT Findings, and Judgment',
  },
  {
    id: 'doc-manipur-2023',
    title: 'Order Constituting the Justice Gita Mittal Oversight Committee on Manipur',
    institution: 'Supreme Court of India (via SC Observer Archive)',
    date: '2023-08-07',
    docType: 'Supreme Court Judgment',
    explanation:
      'Order establishing an all-women committee of three former High Court judges to supervise relief camps, victim compensation, restoration of identity papers, and CBI investigative monitoring in Manipur.',
    sourceUrl: 'https://www.scobserver.in/wp-content/uploads/2023/08/Judgement-Oversight-Committee.pdf',
    downloadUrl: 'https://www.scobserver.in/wp-content/uploads/2023/08/Judgement-Oversight-Committee.pdf',
    relatedInvestigationSlug: 'manipur',
    relatedInvestigationTitle: 'Manipur (2023–2026): Prolonged Ethnic Conflict, President\'s Rule, and Oversight',
  },
  {
    id: 'doc-const-132-bill',
    title: 'The Constitution (One Hundred and Thirty-Second Amendment) Bill, 2026 — Summary & Tracker',
    institution: 'PRS Legislative Research / Parliament of India',
    date: '2026-11-30',
    docType: 'Parliamentary Record',
    explanation:
      'Official legislative summary detailing the 50% seat expansion (raising Lok Sabha max capacity from 550 to 850 and state assemblies to 650), the 2051 inter-state freeze extension, and women\'s quota readiness.',
    sourceUrl: 'https://prsindia.org/billtrack/the-constitution-132nd-amendment-bill-2026',
    downloadUrl: 'https://prsindia.org/files/bills_acts/bills_parliament/2026/Summary_Constitution_%28132nd%29_Amendment_Bill_2026.pdf',
    relatedInvestigationSlug: 'delimitation-controversy',
    relatedInvestigationTitle: '363 to 166: Inside the December 2026 Delimitation Bill Controversy',
  },
  {
    id: 'doc-delim-issues',
    title: 'Issues for Consideration: Delimitation Bills Package (November 2026)',
    institution: 'PRS Legislative Research',
    date: '2026-11-30',
    docType: 'Parliamentary Record',
    explanation:
      'Parliamentary briefing paper examining federal representation ratios, 1971 Census baseline effects, and operational provisions of the Delimitation (Second) Bill, 2026.',
    sourceUrl: 'https://prsindia.org/billtrack/the-delimitation-bill-2026',
    downloadUrl: 'https://prsindia.org/files/bills_acts/bills_parliament/2026/Issues_for_Consideration_Delimitation_Bills_Nov_2026.pdf',
    relatedInvestigationSlug: 'delimitation-controversy',
    relatedInvestigationTitle: '363 to 166: Inside the December 2026 Delimitation Bill Controversy',
  },
  {
    id: 'doc-delim-air',
    title: 'Lok Sabha Division Record: Constitution (132nd Amendment) Bill & Companion Bills',
    institution: 'Akashvani News (Prasar Bharati / Public Broadcaster)',
    date: '2026-12-01',
    docType: 'Government Document',
    explanation:
      'Official public-broadcaster record documenting Lok Sabha passage of the 132nd Constitutional Amendment Bill alongside the Delimitation (Second) Bill and Union Territories Laws (Amendment) Second Bill, 2026.',
    sourceUrl: 'https://newsonair.gov.in/lok-sabha-passes-constitution-132nd-amendment-bill-providing-33-reservation-for-women-also-passes-uts-laws-amendment-2nd-bill-delimitation-2nd-bill-2026-by-voice-vote/',
    relatedInvestigationSlug: 'delimitation-controversy',
    relatedInvestigationTitle: '363 to 166: Inside the December 2026 Delimitation Bill Controversy',
  },
  {
    id: 'doc-doj-epstein',
    title: 'DOJ Publication of 3.5 Million Responsive Pages Under the Epstein Files Transparency Act',
    institution: 'U.S. Department of Justice (Office of Public Affairs)',
    date: '2026-01-30',
    docType: 'Government Document',
    explanation:
      'Official Department of Justice release detailing statutory compliance and scope of federal records published in 2026, within which diplomatic emails involving Hardeep Singh Puri appeared.',
    sourceUrl: 'https://www.justice.gov/opa/pr/department-justice-publishes-35-million-responsive-pages-compliance-epstein-files',
    relatedInvestigationSlug: 'epstein-files-puri',
    relatedInvestigationTitle: 'Hardeep Singh Puri and the 2026 DOJ Epstein Document Release',
  },
  {
    id: 'doc-puri-presser',
    title: 'Salient Points of Union Minister Hardeep Singh Puri\'s Press Conference (Feb 11, 2026)',
    institution: 'Bharatiya Janata Party Official Media Record',
    date: '2026-02-11',
    docType: 'Press Release',
    explanation:
      'Official transcript summary of Minister Puri\'s defence regarding his 2009–2017 International Peace Institute interactions and formal denial of wrongdoing.',
    sourceUrl: 'https://www.bjp.org/pressreleases/salient-points-press-conference-senior-bjp-leader-honble-union-minister-shri-hardeep-singh-puri-0',
    relatedInvestigationSlug: 'epstein-files-puri',
    relatedInvestigationTitle: 'Hardeep Singh Puri and the 2026 DOJ Epstein Document Release',
  },
  {
    id: 'doc-adani-indictment',
    title: 'United States v. Gautam Adani et al. — Unsealed Criminal Indictment & EDNY Release',
    institution: 'U.S. Department of Justice (Eastern District of New York)',
    date: '2024-11-20',
    docType: 'Government Document',
    explanation:
      'Federal criminal indictment and official press release alleging FCPA, wire fraud, and securities fraud conspiracies in connection with Indian solar-energy contracts (later moved for dismissal in August 2026).',
    sourceUrl: 'https://www.justice.gov/usao-edny/pr/billionaire-chairman-conglomerate-and-seven-other-senior-business-executives-indicted',
    downloadUrl: 'https://www.justice.gov/usao-edny/media/1378001/dl?inline',
    relatedInvestigationSlug: 'adani-allegations',
    relatedInvestigationTitle: 'The Adani Dossier: Hindenburg, SEBI Scrutiny, and U.S. Federal Proceedings',
  },
  {
    id: 'doc-sec-adani',
    title: 'SEC Litigation Release No. 26554 (Adani Civil Regulatory Action)',
    institution: 'U.S. Securities and Exchange Commission (SEC)',
    date: '2026-08-12',
    docType: 'Regulatory Filing',
    explanation:
      'Official SEC litigation release tracking civil securities-law proceedings connected to U.S. investor disclosures.',
    sourceUrl: 'https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26554',
    relatedInvestigationSlug: 'adani-allegations',
    relatedInvestigationTitle: 'The Adani Dossier: Hindenburg, SEBI Scrutiny, and U.S. Federal Proceedings',
  },
  {
    id: 'doc-sebi-adicorp',
    title: 'SEBI Adjudication Order in the Matter of Adicorp / Adani-Linked Entities',
    institution: 'Securities and Exchange Board of India (SEBI)',
    date: '2025-09-18',
    docType: 'Regulatory Filing',
    explanation:
      'Official SEBI regulatory adjudication order issued following the Supreme Court-monitored investigation into related-party fund-routing claims.',
    sourceUrl: 'https://www.sebi.gov.in/sebi_data/attachdocs/sep-2025/order_matter_adicorp.pdf',
    downloadUrl: 'https://www.sebi.gov.in/sebi_data/attachdocs/sep-2025/order_matter_adicorp.pdf',
    relatedInvestigationSlug: 'adani-allegations',
    relatedInvestigationTitle: 'The Adani Dossier: Hindenburg, SEBI Scrutiny, and U.S. Federal Proceedings',
  },
  {
    id: 'doc-thapar-2007',
    title: 'CNN-IBN Devil\'s Advocate: Karan Thapar Interview with Gujarat CM Narendra Modi (Oct 2007)',
    institution: 'CNN-IBN Original Broadcast Archive',
    date: '2007-10-21',
    docType: 'Original Interview',
    explanation:
      'Archival broadcast footage of the three-minute Gandhinagar exchange on the 2002 Gujarat riots ending with Modi asking for water and saying "Dosti bani rahe."',
    sourceUrl: 'https://www.youtube.com/watch?v=6WEq6mgjBp0',
    relatedInvestigationSlug: 'karan-thapar-interview',
    relatedInvestigationTitle: 'Three Minutes in Gandhinagar: The 2007 Karan Thapar Interview',
  },
  {
    id: 'doc-jpal-covid',
    title: 'Effects of Lockdown on Non-COVID Health Outcomes in India (Working Paper)',
    institution: 'Abdul Latif Jameel Poverty Action Lab (J-PAL)',
    date: '2020-09-01',
    docType: 'Research Paper',
    explanation:
      'Empirical health-economics study examining non-COVID treatment disruptions and socio-economic impacts during India\'s March–May 2020 strict national lockdown.',
    sourceUrl: 'https://www.povertyactionlab.org/sites/default/files/research-paper/working-paper_effects-of-lockdown-noncovid-health-outcomes-india_september-2020.pdf',
    downloadUrl: 'https://www.povertyactionlab.org/sites/default/files/research-paper/working-paper_effects-of-lockdown-noncovid-health-outcomes-india_september-2020.pdf',
    relatedInvestigationSlug: 'covid-lockdown',
    relatedInvestigationTitle: 'Lockdown at Four Hours\' Notice: Migrant Workers and Contested Pandemic Mortality',
  },
  {
    id: 'doc-pmc-migrants',
    title: 'Internal Migrant Workers and the COVID-19 Lockdown Crisis in India',
    institution: 'National Library of Medicine (PubMed Central)',
    date: '2023-03-10',
    docType: 'Research Paper',
    explanation:
      'Peer-reviewed analysis documenting distress migration, transport halts, income loss, and welfare gaps during the 2020 pandemic shutdown.',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10016940/',
    relatedInvestigationSlug: 'covid-lockdown',
    relatedInvestigationTitle: 'Lockdown at Four Hours\' Notice: Migrant Workers and Contested Pandemic Mortality',
  },
  {
    id: 'doc-nipfp-demo',
    title: 'Demonetisation at Ten: What the Empirical Research Shows',
    institution: 'National Institute of Public Finance and Policy (NIPFP)',
    date: '2026-11-08',
    docType: 'Research Paper',
    explanation:
      'Ten-year empirical policy synthesis evaluating currency return figures, informal sector impacts, digital payment trends, and fiscal outcomes of the November 2016 note ban.',
    sourceUrl: 'https://www.nipfp.org.in/publication-index-page/blog-index-page/demonetisation-at-ten-what-the-empirical-research-shows/',
    relatedInvestigationSlug: 'demonetisation',
    relatedInvestigationTitle: 'Demonetisation: The 99.3% Return Rate and the Supreme Court\'s 4–1 Verdict',
  },
];
