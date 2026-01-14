import React, { useState } from 'react';
import PersonalDetailsForm from './PersonalDetailsForm';
import KasambahayRegistrationForm from './KasambahayRegistrationForm';

const FormFlow = () => {
  const [personalData, setPersonalData] = useState({});
  const [showKasambahayForm, setShowKasambahayForm] = useState(false);

  // Callback from PersonalDetailsForm when "Yes" for house worker
  const handleKasambahayRedirect = () => {
    setShowKasambahayForm(true);
  };

  // Callback from Kasambahay form after submission
  const handleKasambahaySubmit = (kasambahayData) => {
    // Merge Kasambahay data into personalData
    setPersonalData((prev) => ({ ...prev, kasambahay: kasambahayData }));
    setShowKasambahayForm(false); // Go back to PersonalDetailsForm
  };

  return (
    <div>
      {!showKasambahayForm ? (
        <PersonalDetailsForm
          initialData={personalData} // pre-fill if needed
          onBack={() => window.location.href = '/dashboard'}
          onKasambahay={handleKasambahayRedirect} // redirect to Kasambahay form
        />
      ) : (
        <KasambahayRegistrationForm
          initialData={personalData.kasambahay || {}}
          onBack={() => setShowKasambahayForm(false)}
          onSubmit={handleKasambahaySubmit} // return to PersonalDetailsForm after submit
        />
      )}
    </div>
  );
};

export default FormFlow;
