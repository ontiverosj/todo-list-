import React from 'react';
import TypeformLanding from './typeform/TypeformLanding';

function App() {
  // No backend is wired up yet — collected answers are logged so the flow can be
  // verified end to end. Swap this for a POST to your form endpoint / CRM.
  const handleSubmit = (responses) => {
    console.log('Lead Magnet CTA Survey Form submission', responses);
  };

  return <TypeformLanding onSubmit={handleSubmit} />;
}

export default App;
