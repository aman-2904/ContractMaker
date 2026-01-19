import React from 'react';

const AgreementForm = ({ formData, setFormData }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Agreement Details</h2>

            {/* Client Information */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Client Information</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Client Name *
                        </label>
                        <input
                            type="text"
                            name="clientName"
                            value={formData.clientName}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter client name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="client@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contact Number *
                        </label>
                        <input
                            type="text"
                            name="contactNo"
                            value={formData.contactNo}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="+91 XXXXXXXXXX"
                        />
                    </div>
                </div>
            </div>

            {/* Agreement Details */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Agreement Details</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Agreement Date *
                        </label>
                        <input
                            type="date"
                            name="agreementDate"
                            value={formData.agreementDate}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Management Address
                        </label>
                        <input
                            type="text"
                            name="managementAddress"
                            value={formData.managementAddress}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Management Contact
                        </label>
                        <input
                            type="text"
                            name="managementContact"
                            value={formData.managementContact}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </div>

            {/* Hotel/Venue Details */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Hotel / Venue Details</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Hotel / Venue Name *
                        </label>
                        <input
                            type="text"
                            name="hotelName"
                            value={formData.hotelName}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter hotel/venue name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Hotel / Venue Address *
                        </label>
                        <textarea
                            name="hotelAddress"
                            value={formData.hotelAddress}
                            onChange={handleChange}
                            rows="2"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter complete address"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contact Person *
                        </label>
                        <input
                            type="text"
                            name="hotelContactPerson"
                            value={formData.hotelContactPerson}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Contact person phone number"
                        />
                    </div>
                </div>
            </div>

            {/* Event Details */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Event Details</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Event Name
                        </label>
                        <input
                            type="text"
                            name="eventName"
                            value={formData.eventName}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Bride & Groom Name *
                        </label>
                        <input
                            type="text"
                            name="brideGroomName"
                            value={formData.brideGroomName}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter bride & groom names"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Event Dates *
                        </label>
                        <input
                            type="text"
                            name="eventDates"
                            value={formData.eventDates}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., 15-17 March 2026"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Number of Guests (Approx.) *
                        </label>
                        <input
                            type="text"
                            name="numberOfGuests"
                            value={formData.numberOfGuests}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., 200-250"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Venue Areas
                        </label>
                        <input
                            type="text"
                            name="venueAreas"
                            value={formData.venueAreas}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Ballroom / Lawn / Poolside"
                        />
                    </div>
                </div>
            </div>

            {/* Payment Details */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Payment Details</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Currency
                        </label>
                        <input
                            type="text"
                            name="currency"
                            value={formData.currency}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Payment Schedule Table */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Payment Schedule
                            </label>
                            <button
                                type="button"
                                onClick={() => {
                                    setFormData(prev => ({
                                        ...prev,
                                        paymentSchedule: [
                                            ...(prev.paymentSchedule || []),
                                            { date: '', particulars: '', amount: 'INR' }
                                        ]
                                    }));
                                }}
                                className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded hover:bg-blue-100 font-medium transition-colors"
                            >
                                + Add Row
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.paymentSchedule?.map((row, index) => (
                                <div key={index} className="relative group">
                                    <div className="grid grid-cols-12 gap-2 bg-gray-50 p-3 rounded-md border border-gray-200 pr-8">
                                        <div className="col-span-3">
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Date/Stage</label>
                                            <input
                                                type="text"
                                                value={row.date}
                                                onChange={(e) => {
                                                    const newSchedule = [...formData.paymentSchedule];
                                                    newSchedule[index].date = e.target.value;
                                                    setFormData(prev => ({ ...prev, paymentSchedule: newSchedule }));
                                                }}
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="col-span-6">
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Particulars</label>
                                            <input
                                                type="text"
                                                value={row.particulars}
                                                onChange={(e) => {
                                                    const newSchedule = [...formData.paymentSchedule];
                                                    newSchedule[index].particulars = e.target.value;
                                                    setFormData(prev => ({ ...prev, paymentSchedule: newSchedule }));
                                                }}
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="col-span-3">
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Amount</label>
                                            <input
                                                type="text"
                                                value={row.amount}
                                                onChange={(e) => {
                                                    const newSchedule = [...formData.paymentSchedule];
                                                    newSchedule[index].amount = e.target.value;
                                                    setFormData(prev => ({ ...prev, paymentSchedule: newSchedule }));
                                                }}
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const newSchedule = formData.paymentSchedule.filter((_, i) => i !== index);
                                            setFormData(prev => ({ ...prev, paymentSchedule: newSchedule }));
                                        }}
                                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1"
                                        title="Remove row"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Payment Schedule Date
                        </label>
                        <input
                            type="date"
                            name="paymentDate"
                            value={formData.paymentDate}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </div>

            {/* Venue Specific Details */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Venue Specific Details</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Hotel Name (for damage clause)
                        </label>
                        <input
                            type="text"
                            name="hotelNameForDamage"
                            value={formData.hotelNameForDamage}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Ananta Ajaibgarh, Jaipur Rajasthan"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Jurisdiction
                        </label>
                        <input
                            type="text"
                            name="jurisdiction"
                            value={formData.jurisdiction}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Jaipur Rajasthan"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            DJ / Music Cutoff Time
                        </label>
                        <input
                            type="text"
                            name="djCutoffTime"
                            value={formData.djCutoffTime}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., 11:00 PM"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgreementForm;
