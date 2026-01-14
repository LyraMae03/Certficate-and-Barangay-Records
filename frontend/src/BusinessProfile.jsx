import React, { useState } from "react";
import { FiBriefcase, FiFileText, FiCheckCircle, FiShield, FiX } from "react-icons/fi";

const BusinessProfile = () => {
  const [formData, setFormData] = useState({
    applicationType: "new",
    date: "",
    controlNumber: "",
    codeNumber: "",
    businessName: "",
    natureOfBusiness: "",
    proprietorName: "",
    businessAddress: "",
    secRegistrationNumber: "",
    dtiNumber: "",
    mayorsPermitNumber: "",
    dateIssued: "",
    contactNumber: "",
    emailAddress: "",
    representativeName: "",
    representativePosition: "",
    signatureDate: ""
  });

  const [showPrivacy, setShowPrivacy] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (!acceptedPrivacy) {
      alert("Please accept the Data Privacy Statement to proceed.");
      return;
    }
    if (!formData.businessName || !formData.proprietorName || !formData.businessAddress) {
      alert("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
  };

  const PrivacyModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-blue-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FiShield className="w-6 h-6" />
            <h3 className="text-xl font-bold">Data Privacy Statement</h3>
          </div>
          <button onClick={() => setShowPrivacy(false)} className="hover:bg-blue-700 p-2 rounded-lg">
            <FiX className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Privacy content */}
          <p className="font-semibold text-lg text-gray-800 mb-2">Business Clearance Data Privacy</p>
          <p>Ang Barangay Kalusugan ay nangongolekta ng business information para sa:</p>
          <ul className="list-disc ml-6 mb-4">
            <li>Pagbibigay ng Business Clearance</li>
            <li>Monitoring at regulation ng mga negosyo sa barangay</li>
            <li>Compliance sa local ordinances at batas</li>
            <li>Statistical purposes at business development planning</li>
          </ul>
          <p className="font-semibold">Information Collected:</p>
          <ul className="list-disc ml-6 mb-4">
            <li>Business name, nature, at address</li>
            <li>Proprietor/Owner information</li>
            <li>Registration numbers (SEC, DTI, Mayor's Permit)</li>
            <li>Contact details</li>
            <li>Representative information</li>
          </ul>
          <p className="font-semibold">Data Protection:</p>
          <ul className="list-disc ml-6 mb-4">
            <li>Iimbak nang secure at confidential</li>
            <li>Gagamitin lamang para sa legitimate purposes</li>
            <li>Hindi ibabahagi sa third parties nang walang consent</li>
            <li>Protected under RA 10173 (Data Privacy Act)</li>
          </ul>
          <p className="font-semibold">Your Rights:</p>
          <ul className="list-disc ml-6">
            <li>Malaman ang data na nakolekta</li>
            <li>Iwasto ang maling impormasyon</li>
            <li>I-object ang paggamit ng data</li>
            <li>Hilingin ang kopya ng inyong data</li>
          </ul>
        </div>
        <div className="p-4 border-t bg-gray-50 flex justify-end">
          <button
            onClick={() => setShowPrivacy(false)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Application Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Matagumpay na naisumite ang inyong application para sa Business Clearance.
          </p>
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Control Number</p>
            <p className="text-2xl font-bold text-blue-600">BC-{Math.floor(Math.random() * 100000)}</p>
            <p className="text-xs text-gray-500 mt-2">Business: {formData.businessName}</p>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                applicationType: "new",
                date: "",
                controlNumber: "",
                codeNumber: "",
                businessName: "",
                natureOfBusiness: "",
                proprietorName: "",
                businessAddress: "",
                secRegistrationNumber: "",
                dtiNumber: "",
                mayorsPermitNumber: "",
                dateIssued: "",
                contactNumber: "",
                emailAddress: "",
                representativeName: "",
                representativePosition: "",
                signatureDate: ""
              });
              setAcceptedPrivacy(false);
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4">
      {showPrivacy && <PrivacyModal />}

      <div className="max-w-4xl mx-auto">
        {/* Back to Dashboard */}
        <div className="mb-4">
          <button
            onClick={() => (window.location.href = "/home")}
            className="flex items-center gap-2 text-blue-600 hover:underline font-medium"
          >
            &larr; Back to Dashboard
          </button>
        </div>

        {/* Header */}
        <div className="bg-white rounded-t-xl shadow-lg p-8 mb-1">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">BARANGAY KALUSUGAN</h1>
            <p className="text-lg text-gray-600">Area 21, District IV</p>
            <p className="text-xl font-semibold text-blue-600 mt-2">Application for Barangay Business Clearance</p>
          </div>

          <div className="border-t border-b py-4 my-6">
            <h2 className="text-xl font-bold text-center text-gray-800">BUSINESS PROFILE</h2>
          </div>

          {/* Application Type and Date */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Application Type <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-6">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="applicationType"
                    value="new"
                    checked={formData.applicationType === "new"}
                    onChange={handleInputChange}
                    className="mr-2 w-4 h-4"
                  />
                  <span className="font-medium">NEW</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="applicationType"
                    value="old"
                    checked={formData.applicationType === "old"}
                    onChange={handleInputChange}
                    className="mr-2 w-4 h-4"
                  />
                  <span className="font-medium">OLD</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Business Information */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <FiBriefcase className="w-5 h-5 text-blue-600" />
                Business Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name of Business <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nature of Business <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="natureOfBusiness"
                    value={formData.natureOfBusiness}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name of Proprietor <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="proprietorName"
                    value={formData.proprietorName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address of Business <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="businessAddress"
                    value={formData.businessAddress}
                    onChange={handleInputChange}
                    rows="2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Registration Details */}
            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <FiFileText className="w-5 h-5 text-blue-600" />
                Registration Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SEC Registration Number</label>
                  <input
                    type="text"
                    name="secRegistrationNumber"
                    value={formData.secRegistrationNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">DTI Number</label>
                  <input
                    type="text"
                    name="dtiNumber"
                    value={formData.dtiNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mayor's Permit Number</label>
                  <input
                    type="text"
                    name="mayorsPermitNumber"
                    value={formData.mayorsPermitNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date Issued</label>
                  <input
                    type="date"
                    name="dateIssued"
                    value={formData.dateIssued}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Contact, Representative, Signature, Privacy, Submit Sections go here (same as before) */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;
