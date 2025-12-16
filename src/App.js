import React, { useEffect, useState } from 'react';
import MainPage from './components/MainPage/MainPage';
import PricePage from './components/PricePage/PricePage';
import RadiologyPage from './components/RadiologyPage/RadiologyPage';
import CTPage from './components/CTPage/CTPage';
import XRayPage from './components/XRayPage/XRayPage';
import MRIPage from './components/MRIPage/MRIPage';
import LabPage from './components/LabPage/LabPage';
import MicroscopyPage from './components/MicroscopyPage/MicroscopyPage';
import MicroscopyUroPage from './components/MicroscopyUroPage/MicroscopyUroPage';
import ClinicalPage from './components/ClinicalPage/ClinicalPage';
import BloodPage from './components/BloodPage/BloodPage';
import BiochemistryPage from './components/BiochemistryPage/BiochemistryPage';
import CoagulationPage from './components/CoagulationPage/CoagulationPage';
import SerologyPage from './components/SerologyPage/SerologyPage';
import ExpressPage from './components/ExpressPage/ExpressPage';
import CytologyPage from './components/CytologyPage/CytologyPage';
import CheckupPage from './components/CheckupPage/CheckupPage';
import MaleHealthPage from './components/MaleHealthPage/MaleHealthPage';
import FemaleHealthPage from './components/FemaleHealthPage/FemaleHealthPage';
import CardioPreventionPage from './components/CardioPreventionPage/CardioPreventionPage';
import InfectionControlPage from './components/InfectionControlPage/InfectionControlPage';
import FunctionalPage from './components/FunctionalPage/FunctionalPage';
import CosmetologyPage from './components/CosmetologyPage/CosmetologyPage';
import RemovalPage from './components/RemovalPage/RemovalPage';
import PhototherapyPage from './components/PhototherapyPage/PhototherapyPage';
import VesselRemovalPage from './components/VesselRemovalPage/VesselRemovalPage';
import SkinResurfacingPage from './components/SkinResurfacingPage/SkinResurfacingPage';
import DoctorsPage from './components/DoctorsPage/DoctorsPage';

import FaqPage from './components/FaqPage/FaqPage';
import ReviewPage from './components/ReviewPage/ReviewPage';
import DoctorServicesPage from './components/DoctorServicesPage/DoctorServicesPage';

import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('main');

  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const tg = window.Telegram?.WebApp;

  useEffect(() => {
    if (tg) {
      tg.expand();
      
      const userData = tg.initDataUnsafe?.user;
      if (userData) {
        setUser(userData);
      }

      if (currentPage === 'main') {
        tg.BackButton.hide();
      } else {
        tg.BackButton.show();
        tg.BackButton.onClick(() => {
          handleBack();
        });
      }

      return () => {
        tg.BackButton.offClick(() => {});
      };
    }
  }, [tg, currentPage]);

  const handleButtonClick = (buttonName, price = '') => {
    const message = price ? `${buttonName} - ${price}` : buttonName;
    if (tg) {
      tg.showAlert(`Вы выбрали: ${message}`);
    } else {
      alert(`Вы выбрали: ${message}`);
    }
  };

  // Что то новое)

  const handleOpenFaq = () => {
    setCurrentPage('faq');
  };

  const handleOpenReview = () => {
    setCurrentPage('review');
  };

  const handleOpenDoctorServices = (doctor) => {
  setSelectedDoctor(doctor);
  setCurrentPage('doctorServices');
};

const handleBackFromServices = () => {
  setCurrentPage('doctors');
};

  // Что то новое выше)
  const handleOpenPrice = () => {
    setCurrentPage('price');
  };

  const handleOpenRadiology = () => {
    setCurrentPage('radiology');
  };

  const handleOpenCT = () => {
    setCurrentPage('ct');
  };

  const handleOpenXRay = () => {
    setCurrentPage('xray');
  };

  const handleOpenMRI = () => {
    setCurrentPage('mri');
  };

  const handleOpenLab = () => {
    setCurrentPage('lab');
  };

  const handleOpenMicroscopy = () => {
    setCurrentPage('microscopy');
  };

  const handleOpenMicroscopyUro = () => {
    setCurrentPage('microscopyUro');
  };

  const handleOpenClinical = () => {
    setCurrentPage('clinical');
  };

  const handleOpenBlood = () => {
    setCurrentPage('blood');
  };

  const handleOpenBiochemistry = () => {
    setCurrentPage('biochemistry');
  };

  const handleOpenCoagulation = () => {
    setCurrentPage('coagulation');
  };

  const handleOpenSerology = () => {
    setCurrentPage('serology');
  };

  const handleOpenExpress = () => {
    setCurrentPage('express');
  };

  const handleOpenCytology = () => {
    setCurrentPage('cytology');
  };

  const handleOpenCheckup = () => {
    setCurrentPage('checkup');
  };

  const handleOpenMaleHealth = () => {
    setCurrentPage('maleHealth');
  };

  const handleOpenFemaleHealth = () => {
    setCurrentPage('femaleHealth');
  };

  const handleOpenCardioPrevention = () => {
    setCurrentPage('cardioPrevention');
  };

  const handleOpenInfectionControl = () => {
    setCurrentPage('infectionControl');
  };

  const handleOpenFunctional = () => {
    setCurrentPage('functional');
  };

  const handleOpenCosmetology = () => {
    setCurrentPage('cosmetology');
  };

  const handleOpenRemoval = () => {
    setCurrentPage('removal');
  };

  const handleOpenPhototherapy = () => {
    setCurrentPage('phototherapy');
  };

  const handleOpenVesselRemoval = () => {
    setCurrentPage('vesselRemoval');
  };

  const handleOpenSkinResurfacing = () => {
    setCurrentPage('skinResurfacing');
  };

  const handleOpenDoctors = () => {
    setCurrentPage('doctors');
  };

  const handleBack = () => {

    if (currentPage === 'ct' || currentPage === 'xray' || currentPage === 'mri') {
      setCurrentPage('radiology');
    } else if (currentPage === 'microscopy' || currentPage === 'microscopyUro' || currentPage === 'clinical' || currentPage === 'blood' || currentPage === 'biochemistry' || currentPage === 'coagulation' || currentPage === 'serology' || currentPage === 'express' || currentPage === 'cytology') {
      setCurrentPage('lab');
    } else if (currentPage === 'maleHealth' || currentPage === 'femaleHealth' || currentPage === 'cardioPrevention' || currentPage === 'infectionControl') {
      setCurrentPage('checkup');
    } else if (currentPage === 'removal' || currentPage === 'phototherapy' || currentPage === 'vesselRemoval' || currentPage === 'skinResurfacing') {
      setCurrentPage('cosmetology');
    } else if (currentPage === 'functional' || currentPage === 'cosmetology' || currentPage === 'doctors') {
      setCurrentPage('price');
    } else if (currentPage === 'checkup') {
      setCurrentPage('price');
    } else if (currentPage === 'radiology' || currentPage === 'lab') {
      setCurrentPage('price');
    } else if (currentPage === 'price') {
      setCurrentPage('main');
    } else if (currentPage === 'faq') {
      setCurrentPage('main');
    } else if (currentPage === 'review' || currentPage === 'faq') {
      setCurrentPage('main');
    }
  };

  const handleBackToRadiology = () => {
    setCurrentPage('radiology');
  };

  const handleBackToPrice = () => {
    setCurrentPage('price');
  };

  const handleBackToLab = () => {
    setCurrentPage('lab');
  };

  const handleBackToCheckup = () => {
    setCurrentPage('checkup');
  };

  const handleBackToCosmetology = () => {
    setCurrentPage('cosmetology');
  };

  return (
    <div className="App">
      <div className="container">
        {currentPage === 'main' && (
          <MainPage 
            onButtonClick={handleButtonClick}
            onOpenPrice={handleOpenPrice}
            onOpenFaq={handleOpenFaq}
            onOpenReview={handleOpenReview}
            user={user}
          />
        )}
        
        {currentPage === 'price' && (
          <PricePage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
            onOpenRadiology={handleOpenRadiology}
            onOpenLab={handleOpenLab}
            onOpenCheckup={handleOpenCheckup}
            onOpenFunctional={handleOpenFunctional}
            onOpenCosmetology={handleOpenCosmetology}
            onOpenDoctors={handleOpenDoctors}
          />
        )}
        

        {currentPage === 'radiology' && (
          <RadiologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
            onOpenCT={handleOpenCT}
            onOpenXRay={handleOpenXRay}
            onOpenMRI={handleOpenMRI}
          />
        )}

        {currentPage === 'faq' && (
          <FaqPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
          />
        )}

        {currentPage === 'review' && (
  <ReviewPage 
    onButtonClick={handleButtonClick}
    onBack={handleBack}
  />
)}


{currentPage === 'doctorServices' && selectedDoctor && (
  <DoctorServicesPage 
    onButtonClick={handleButtonClick}
    onBack={handleBackFromServices}
    doctor={selectedDoctor}
  />
)}

        {currentPage === 'ct' && (
          <CTPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToRadiology}
          />
        )}

        {currentPage === 'xray' && (
          <XRayPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToRadiology}
          />
        )}

        {currentPage === 'mri' && (
          <MRIPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToRadiology}
          />
        )}

        {currentPage === 'lab' && (
          <LabPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
            onOpenMicroscopy={handleOpenMicroscopy}
            onOpenMicroscopyUro={handleOpenMicroscopyUro}
            onOpenClinical={handleOpenClinical}
            onOpenBlood={handleOpenBlood}
            onOpenBiochemistry={handleOpenBiochemistry}
            onOpenCoagulation={handleOpenCoagulation}
            onOpenSerology={handleOpenSerology}
            onOpenExpress={handleOpenExpress}
            onOpenCytology={handleOpenCytology}
          />
        )}

        {currentPage === 'microscopy' && (
          <MicroscopyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'microscopyUro' && (
          <MicroscopyUroPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'clinical' && (
          <ClinicalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'blood' && (
          <BloodPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'biochemistry' && (
          <BiochemistryPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'coagulation' && (
          <CoagulationPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'serology' && (
          <SerologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'express' && (
          <ExpressPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'cytology' && (
          <CytologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'checkup' && (
          <CheckupPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
            onOpenMaleHealth={handleOpenMaleHealth}
            onOpenFemaleHealth={handleOpenFemaleHealth}
            onOpenCardioPrevention={handleOpenCardioPrevention}
            onOpenInfectionControl={handleOpenInfectionControl}
          />
        )}

        {currentPage === 'maleHealth' && (
          <MaleHealthPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'femaleHealth' && (
          <FemaleHealthPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'cardioPrevention' && (
          <CardioPreventionPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'infectionControl' && (
          <InfectionControlPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'functional' && (
          <FunctionalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
          />
        )}

        {currentPage === 'cosmetology' && (
          <CosmetologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
            onOpenRemoval={handleOpenRemoval}
            onOpenPhototherapy={handleOpenPhototherapy}
            onOpenVesselRemoval={handleOpenVesselRemoval}
            onOpenSkinResurfacing={handleOpenSkinResurfacing}
          />
        )}

        {currentPage === 'removal' && (
          <RemovalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'phototherapy' && (
          <PhototherapyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'vesselRemoval' && (
          <VesselRemovalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'skinResurfacing' && (
          <SkinResurfacingPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

   {currentPage === 'doctors' && (
  <DoctorsPage 
    onButtonClick={handleButtonClick}
    onBack={handleBack}
    onOpenDoctorServices={handleOpenDoctorServices} // ← Добавьте это
  />
)}
      </div>
    </div>
  );
}

export default App;