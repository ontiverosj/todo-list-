// Form definition mirrored from the live typeform:
// https://form.typeform.com/to/OTTP1pOS  ("Lead Magnet CTA Survey Form")
// Structure, copy and theme colors match the published form 1:1.

export const theme = {
  background: '#2A1B5E',
  question: '#FFFFFF',
  answer: '#FFFFFF',
  button: '#2563EB',
  buttonContent: '#FFFFFF',
};

export const welcomeScreen = {
  id: 'IXy7Rs3lvrmx',
  title: 'Join the AI Business Acquisition Community',
  description:
    'Get exclusive insights, AI-powered acquisition strategies, real-world case studies, and practical workflows to help you find, evaluate, and grow businesses. Complete this short survey to join the community and be the first to know when the full 30-Prompt AI Business Acquisition Playbook is released. 🚀',
  buttonText: 'Start',
  timeToComplete: 'Takes 1 minute',
};

export const thankYouScreen = {
  id: 'VUItMMAlTiih',
  title: "You're In! 🎉",
  description: [
    'Thanks for joining the AI Business Acquisition Community.',
    "You'll receive exclusive insights, practical AI workflows, real-world acquisition case studies, and updates on new resources designed to help you find, acquire, and grow businesses more effectively.",
    "You'll also be among the first to know when the 30-Prompt AI Business Acquisition Playbook becomes available.",
    "Keep an eye on your inbox—we'll be sharing valuable content soon.",
  ],
};

export const fields = [
  {
    id: '8srnK4wYOCwg',
    type: 'contact_info',
    title: 'Name',
    required: true,
    subfields: [
      { key: 'first_name', title: 'First name', required: true },
      { key: 'last_name', title: 'Last name', required: true },
    ],
  },
  {
    id: 'Ei3BGcuQ18pB',
    type: 'email',
    title: 'Email Address',
    required: true,
  },
  {
    id: '7wmFSLwq8ku4',
    type: 'multiple_choice',
    title: 'Which best describes you?',
    required: true,
    allowOther: true,
    choices: [
      { id: 'u4TcLfXZQm5J', label: 'Searcher' },
      { id: 'RXmAiX9YfCun', label: 'Acquisition Entrepreneur' },
      { id: 'PYZ9M4YZBcde', label: 'Business Owner' },
      { id: 'tSANkCBPYXik', label: 'Operator' },
      { id: 'bDtpejiHFKtM', label: 'Investor' },
    ],
  },
  {
    id: 'D4udYIGc301q',
    type: 'multiple_choice',
    title: 'What stage are you currently in?',
    required: true,
    allowOther: false,
    choices: [
      { id: 'EZmLGUSC2Bs5', label: 'Just exploring acquisitions' },
      { id: 'QARCX0G0PipD', label: 'Actively searching for a business' },
      { id: '91Au9QLiV0Ts', label: 'Evaluating opportunities' },
      { id: 'eN3v4x53QyKy', label: 'Conducting due diligence' },
      { id: 'lCcDnxJiTYI9', label: 'Preparing to submit an LOI' },
      { id: 'RcrW1kMYKsb4', label: 'Already own a business' },
    ],
  },
  {
    id: 'sTahVAeUMzUn',
    type: 'multiple_choice',
    title: "What's your biggest challenge right now?",
    required: true,
    allowOther: true,
    choices: [
      { id: 'okSb7Ub3E17g', label: 'Finding deals' },
      { id: 'C8FYfJ21xgjf', label: 'Reaching business owners' },
      { id: 'ocBer6svPM9z', label: 'Deal analysis' },
      { id: 'JPikHrHD6nIO', label: 'Due diligence' },
      { id: 'CUEi1HeQuhK7', label: 'Financing' },
      { id: 'Wct0Kq8LDmzK', label: 'Operations & growth' },
    ],
  },
  {
    id: 'yv1BNsRLRyZV',
    type: 'yes_no',
    title:
      'If the full 30-Prompt AI Business Acquisition Playbook were available today, would you be interested?',
    required: true,
  },
];
