export interface SearchFaq {
  question: string;
  answer: string;
}

/**
 * Short, visible answers for recurring discovery questions. Keep these aligned
 * with the editorial policy and never turn them into keyword stuffing.
 */
export const SEARCH_FAQS: SearchFaq[] = [
  {
    question: 'What is KWIN City?',
    answer: 'KWIN City is a proposed Knowledge, Wellbeing, and Innovation City discussed in the North Bengaluru growth corridor. This portal provides independent research context; it is not an official Government of Karnataka or KIADB website.',
  },
  {
    question: 'Where is KWIN City located?',
    answer: 'The portal studies the Doddaballapur–Dabaspet corridor in Bengaluru Rural, Karnataka, India, including its relationship to the STRR and Kempegowda International Airport. Location and project claims should be checked against current primary records.',
  },
  {
    question: 'How can I verify a KWIN City land or survey-number claim?',
    answer: 'Start with the Evidence Vault and Regulatory Navigator, then verify the original KIADB, Karnataka government, land-record, and other responsible-authority records. Portal tools are research aids, not title certificates, legal opinions, or government decisions.',
  },
  {
    question: 'Are the KWIN City valuation figures official?',
    answer: 'No. Valuation figures on this portal are indicative model inputs and scenarios. They are not appraisals, market guarantees, compensation orders, or investment advice.',
  },
  {
    question: 'Who publishes the KWIN City Research Portal?',
    answer: 'The portal is an independent open research project authored by Aarti S Ravikumar, with research and consultancy context identified on the site. It is published under the MIT-licensed aartisr/kwin-city-portal repository.',
  },
];

export const SEARCH_TOPIC_LABELS = [
  'KWIN City research',
  'North Bengaluru growth corridor',
  'Doddaballapur Dabaspet planning context',
  'KIADB land acquisition research',
  'KWIN City spatial analysis',
  'land valuation assumptions',
  'regulatory and evidence review',
];
