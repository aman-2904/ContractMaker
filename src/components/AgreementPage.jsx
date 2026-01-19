import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import AgreementForm from './AgreementForm';
import AgreementPreview from './AgreementPreview';

const AgreementPage = () => {
    const [formData, setFormData] = useState({
        // Page 1 & General
        clientName: '',
        email: '',
        contactNo: '',

        // Page 2 - Agreement Details
        agreementDate: '',
        managementAddress: 'Shivani.sharma@noshnshots.com',
        managementContact: '+91 99908-7771',

        // Page 2 - Hotel Details
        hotelName: '',
        hotelAddress: '',
        hotelContactPerson: '',

        // Page 2 - Event Details
        eventName: 'Wedding Celebration',
        brideGroomName: '',
        eventDates: '',
        numberOfGuests: '',
        venueAreas: 'Ballroom / Lawn / Poolside / Other',

        // Page 4 - Payment
        currency: 'INR',
        paymentDate: '',
        paymentSchedule: [
            { date: 'Date of Signing Contract', particulars: '30 % of overall total as Initial Deposit', amount: 'INR' },
            { date: '90 days prior to event', particulars: '30 % of overall total as Second Deposit', amount: 'INR' },
            { date: '60 Days prior to event', particulars: '20 % of overall total as Third Deposit', amount: 'INR' },
            { date: '30 Days prior to event', particulars: '20 % of overall total as a final deposit', amount: 'INR' }
        ],

        // Page 5 - Venue Specific
        hotelNameForDamage: 'Ananta Ajaibgarh, Jaipur Rajasthan',
        jurisdiction: 'Jaipur Rajasthan',
        djCutoffTime: ''
    });

    const [isGenerating, setIsGenerating] = useState(false);

    const generatePDF = async () => {
        setIsGenerating(true);

        try {
            const element = document.getElementById('agreement-preview');

            // Add PDF mode attribute to remove yellow highlights
            element.setAttribute('data-pdf-mode', 'true');

            const options = {
                margin: [10, 10, 10, 10],
                filename: `Hotel_Wedding_Agreement_${formData.clientName || 'Client'}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    letterRendering: true,
                    logging: false
                },
                jsPDF: {
                    unit: 'mm',
                    format: 'a4',
                    orientation: 'portrait'
                },
                pagebreak: {
                    mode: ['avoid-all', 'css', 'legacy'],
                    before: '.page-break'
                }
            };

            await html2pdf().set(options).from(element).save();

            // Remove PDF mode attribute to restore yellow highlights
            element.removeAttribute('data-pdf-mode');

        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Hotel & Wedding Venue Agreement Generator
                    </h1>
                    <p className="text-gray-600">
                        Fill in the details below to generate your professional agreement
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Form Section */}
                    <div className="lg:sticky lg:top-8 h-fit">
                        <AgreementForm formData={formData} setFormData={setFormData} />
                    </div>

                    {/* Preview Section */}
                    <div className="bg-gray-100 p-4 rounded-lg shadow-lg overflow-auto" style={{ maxHeight: '90vh' }}>
                        <div className="mb-4 flex justify-between items-center sticky top-0 bg-gray-100 pb-4 z-10">
                            <h2 className="text-xl font-bold text-gray-800">Agreement Preview</h2>
                            <button
                                onClick={generatePDF}
                                disabled={isGenerating}
                                className="no-print bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isGenerating ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        Generate PDF
                                    </>
                                )}
                            </button>
                        </div>
                        <AgreementPreview formData={formData} />
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center text-gray-600 text-sm mt-8">
                    <p>© 2026 Shaadi Platform by Nosh N Shots. All rights reserved.</p>
                    <p className="mt-2">
                        <span className="inline-block bg-yellow-200 px-2 py-1 rounded">Yellow highlighted fields</span>
                        {' '}are editable in the form above
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AgreementPage;
