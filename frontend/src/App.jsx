import React, { useState } from 'react';
import Dashboard from './Dashboard';
import PersonalDetailsForm from './PersonalDetailsForm';
import KasambahayRegistrationForm from './KasambahayRegistrationForm';
import RecordOfBarangayInhabitantsForm from './RecordOfBarangayInhabitantsForm';
import BusinessProfile from './BusinessProfile';
import Home from "./Home";
import Login from "./Login";


function App() {
  const [currentView, setCurrentView] = useState("login");
  const [personalFormData, setPersonalFormData] = useState({}); // Save Personal Form state


  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;

      case 'dashboard':
        return <PersonalDetailsForm onBack={() => setCurrentView('dashboard')} />;

      case 'personal':
        return (
          <PersonalDetailsForm
            initialData={personalFormData}
            onBack={() => setCurrentView('home')}
            onKasambahayYes={(data) => {
              setPersonalFormData(data); // Save filled data
              setCurrentView('kasambahay'); // Go to Kasambahay form
            }}
          />
        );

       case 'kasambahay':
        return (
          <KasambahayRegistrationForm
            onBack={() => setCurrentView('personal')} // go back without submitting
            onSubmitComplete={(kasambahayData) => {
              setPersonalFormData({ ...personalFormData, ...kasambahayData });
              setCurrentView('personal'); // return to PersonalDetailsForm
            }}
          />
        );

      case 'business':
        return <BusinessProfile />;

      case 'rbi':
        return <RecordOfBarangayInhabitantsForm onBack={() => setCurrentView('home')} />;
      
      case "login":
        return <Login onLogin={() => setCurrentView("home")} />;


      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div>
      {renderView()}
    </div>
  );
}

export default App;
