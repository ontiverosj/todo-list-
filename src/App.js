import React, { useEffect } from 'react';
import TypeformLanding from './typeform/TypeformLanding';
import { flushPendingLeads, submitLead } from './leads/submitLead';

function App() {
  // Retry anything a previous visit could not deliver.
  useEffect(() => {
    flushPendingLeads();
  }, []);

  return <TypeformLanding onSubmit={submitLead} />;
}

export default App;
