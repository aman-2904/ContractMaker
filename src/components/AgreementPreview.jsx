import React from 'react';

const AgreementPreview = ({ formData }) => {
    const EditableField = ({ children, className = "" }) => (
        <span className={`editable-field ${className}`}>{children || '[Not provided]'}</span>
    );

    return (
        <div id="agreement-preview" className="agreement-preview bg-white p-12 shadow-lg max-w-[210mm] mx-auto" style={{ fontSize: '11pt', lineHeight: '1.5' }}>

            {/* PAGE 1 - TITLE & EVENT DETAILS */}
            <div className="page-1 mb-8">
                <h1 className="text-center text-xl font-bold mb-6">HOTEL & WEDDING VENUE AGREEMENT</h1>

                <p className="text-center mb-6"><strong><span className="underline">(Provided by the Shaadi Platform by Nosh N Shots)</span></strong></p>

                <p className="mb-6">This Agreement is made on <EditableField>{formData.agreementDate}</EditableField>, by and between:</p>

                <h3 className="text-center font-bold mb-4">Management Agency:</h3>

                <p className="mb-1"><strong>Name:</strong> Shaadi Platform by Nosh N Shots</p>
                <p className="mb-1"><strong>Address:</strong> <EditableField>{formData.managementAddress}</EditableField></p>
                <p className="mb-4"><strong>Contact:</strong> <EditableField>{formData.managementContact}</EditableField></p>

                <p className="mb-6">AND</p>

                <h3 className="text-center font-bold mb-4">Hotel / Wedding Venue:</h3>

                <p className="mb-1"><strong>Name:</strong> <EditableField>{formData.hotelName}</EditableField></p>
                <p className="mb-1"><strong>Address:</strong> <EditableField>{formData.hotelAddress}</EditableField></p>
                <p className="mb-6"><strong>Contact Person:</strong> <EditableField>{formData.hotelContactPerson}</EditableField></p>

                <p className="mb-6">
                    <strong>SUB: - Letter of Agreement between <EditableField>{formData.clientName}</EditableField> & Shaadi Platform by Nosh N Shots</strong>
                </p>

                <p className="mb-6">
                    This Agreement defines the terms and conditions under which the Hotel shall provide venue facilities, and the
                    Management Agency shall plan, coordinate, manage, and execute the wedding and related events ("Event") on
                    behalf of the <EditableField>Client</EditableField>.
                </p>

                <h2 className="text-base font-bold mb-4">EVENT DETAILS</h2>

                <table className="agreement-table w-full mb-6">
                    <tbody>
                        <tr>
                            <td className="border border-black p-2 font-bold w-1/3">Event Name</td>
                            <td className="border border-black p-2 w-2/3"><EditableField>{formData.eventName}</EditableField></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">Client Name</td>
                            <td className="border border-black p-2"><EditableField>{formData.brideGroomName}</EditableField></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">Event Dates</td>
                            <td className="border border-black p-2"><EditableField>{formData.eventDates}</EditableField></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">Number of Guests</td>
                            <td className="border border-black p-2"><EditableField>{formData.numberOfGuests}</EditableField></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">Venue Areas</td>
                            <td className="border border-black p-2"><EditableField>{formData.venueAreas}</EditableField></td>
                        </tr>
                    </tbody>
                </table>

                <h2 className="text-base font-bold mb-4">SCOPE OF SERVICES (VENUE OBLIGATIONS)</h2>

                <p className="mb-2">The Venue agrees to provide the following:</p>

                <ul className="list-disc ml-8 mb-6">
                    <li>Exclusive access to agreed event areas</li>
                    <li>Power, water, lighting, and basic infrastructure</li>
                    <li>Furniture as per agreed layout</li>
                    <li>Washroom facilities</li>
                    <li>Back-of-house/vendor access</li>
                    <li>Security and housekeeping support</li>
                </ul>

                <div className="page-footer">
                    <div className="text-left"><EditableField>{formData.clientName || 'CLIENT NAME'}</EditableField></div>
                    <div className="text-right">MS. SHIVANI</div>
                </div>
            </div>

            {/* PAGE BREAK */}
            <div className="page-break"></div>

            {/* PAGE 2 - SAFETY, INDEMNITY, FORCE MAJEURE */}
            <div className="page-2 mb-8">
                <h2 className="text-base font-bold mb-4">SAFETY & COMPLIANCE</h2>

                <ul className="list-disc ml-8 mb-6">
                    <li>Fire safety, crowd control, and emergency protocols to be followed</li>
                    <li>Event to comply with local laws and government regulations</li>
                    <li>No illegal or prohibited activities allowed</li>
                </ul>

                <h2 className="text-base font-bold mb-4">INDEMNITY</h2>

                <p className="mb-2">The Client and Hotel agree to indemnify and hold harmless the Management Agency from:</p>

                <ul className="list-disc ml-8 mb-4">
                    <li>Legal claims</li>
                    <li>Penalties</li>
                    <li>Vendor disputes</li>
                    <li>Licensing violations</li>
                    <li>Guest misconduct</li>
                </ul>

                <p className="mb-6">This clause survives termination.</p>

                <h2 className="text-base font-bold mb-4">FORCE MAJEURE</h2>

                <p className="mb-1">
                    The Management Agency shall not be liable for delays or failures due to events beyond control including natural disasters,
                    government orders, pandemics, or curfews.
                </p>
                <p className="mb-6">All payments remain non-refundable.</p>

                <h2 className="text-base font-bold mb-4">TERMINATION</h2>

                <p className="mb-2">The Management Agency may terminate the Agreement with immediate effect in case of:</p>

                <ul className="list-disc ml-8 mb-4">
                    <li>Payment defaults</li>
                    <li>Client interference</li>
                    <li>Breach of terms</li>
                    <li>Reputational risk</li>
                </ul>

                <p className="mb-6">All dues become immediately payable.</p>

                <h2 className="text-base font-bold mb-4">CLIENT RESPONSIBILITIES</h2>

                <p className="mb-2">The Client shall:</p>

                <ul className="list-disc ml-8 mb-4">
                    <li>Ensure guest discipline</li>
                    <li>Be liable for guest.</li>
                    <li>Ensure compliance with laws</li>
                    <li>Provide accurate information and approvals</li>
                </ul>

                <p className="mb-6">Failure releases the Management Agency from liability.</p>

                <h2 className="text-base font-bold mb-4">INTELLECTUAL PROPERTY & PROMOTION</h2>

                <p className="mb-1">All event concepts, designs, and plans remain the intellectual property of the Management Agency.</p>
                <p className="mb-6">The Agency may use event content for marketing unless restricted in writing.</p>

                <div className="page-footer">
                    <div className="text-left"><EditableField>{formData.clientName || 'CLIENT NAME'}</EditableField></div>
                    <div className="text-right">MS. SHIVANI</div>
                </div>
            </div>

            {/* PAGE BREAK */}
            <div className="page-break"></div>

            {/* PAGE 3 - ROLE & PAYMENT TERMS */}
            <div className="page-3 mb-8">
                <h2 className="text-base font-bold mb-4">ROLE OF MANAGEMENT AGENCY</h2>

                <p className="mb-2">The Management Agency shall:</p>

                <ul className="list-disc ml-8 mb-4">
                    <li>Act as the sole point of coordination between the client and venue</li>
                    <li>Manage event planning, timelines, and execution</li>
                    <li>Coordinate with vendors (decor, sound, catering, etc.)</li>
                </ul>

                <h2 className="text-base font-bold mb-4">ENSURE COMPLIANCE WITH VENUE POLICIES</h2>

                <h2 className="text-base font-bold mb-4">PAYMENT TERMS</h2>
                <p className="mb-4">As agreed, the deposit schedule for your block will be as per this schedule: <EditableField>{formData.currency}</EditableField></p>

                <table className="agreement-table w-full mb-6">
                    <thead>
                        <tr>
                            <th className="border border-black p-2 text-left w-1/3">Date</th>
                            <th className="border border-black p-2 text-left w-1/3">PARTICULARS</th>
                            <th className="border border-black p-2 text-left w-1/3">AMOUNT</th>
                        </tr>
                    </thead>
                    <tbody>
                        {formData.paymentSchedule?.map((row, index) => (
                            <tr key={index}>
                                <td className="border border-black p-2"><EditableField>{row.date}</EditableField></td>
                                <td className="border border-black p-2"><EditableField>{row.particulars}</EditableField></td>
                                <td className="border border-black p-2"><EditableField>{row.amount}</EditableField></td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <p className="mb-6">
                    To confirm booking for the Event, request you to send us a signed copy of this Agreement, a copy of the PAN card /or GST
                    Registration Copy (as applicable) along with scheduled advances on <EditableField>{formData.paymentDate}</EditableField>.
                </p>

                <h2 className="text-base font-bold mb-4">CANCELLATION & REFUND POLICY</h2>

                <p className="mb-4">
                    If the Event is partially or entirely cancelled, the Hotel must be notified in writing. The Initial Deposit is non-refundable and shall
                    be forfeited in the event of any cancellation. Additionally, Cancellation Fee is calculated as per table below.
                </p>

                <table className="agreement-table w-full mb-6">
                    <thead>
                        <tr>
                            <th className="border border-black p-2 text-left w-1/2">Notification of cancellation (no. of days prior to event / Group)</th>
                            <th className="border border-black p-2 text-left w-1/2">Cancellation fee</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-black p-2"><EditableField>More than 180 days</EditableField></td>
                            <td className="border border-black p-2"><EditableField>25 % of Total Estimated Revenue (plus applicable taxes)</EditableField></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2"><EditableField>Between 180-120 days</EditableField></td>
                            <td className="border border-black p-2"><EditableField>50 % of Total Estimated Revenue (plus applicable taxes)</EditableField></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2"><EditableField>Between 120-90 days</EditableField></td>
                            <td className="border border-black p-2"><EditableField>75 % of Total Estimated Revenue (plus applicable taxes)</EditableField></td>
                        </tr>
                    </tbody>
                </table>

                <h2 className="text-base font-bold mb-4">POSTPONEMENT</h2>

                <p className="mb-2">Postponement shall be subject to:</p>

                <ul className="list-disc ml-8 mb-6">
                    <li>Availability of the Management Agency</li>
                    <li>Revised commercial terms</li>
                    <li>Additional coordination fees</li>
                </ul>

                <h2 className="text-base font-bold mb-4">NON-REFUNDABILITY</h2>

                <p className="mb-6">
                    All professional fees paid to the Management Agency are <strong>non-refundable under any circumstances</strong>.
                    Vendor advances are subject to vendor cancellation policies, and the Management Agency shall not be liable for refunds.
                </p>

                <div className="page-footer">
                    <div className="text-left"><EditableField>{formData.clientName || 'CLIENT NAME'}</EditableField></div>
                    <div className="text-right">MS. SHIVANI</div>
                </div>
            </div>

            {/* PAGE BREAK */}
            <div className="page-break"></div>

            {/* PAGE 4 - INDEMNIFICATION & POLICIES */}
            <div className="page-4 mb-8">
                <h2 className="text-base font-bold mb-4">INDEMNIFICATION AND HOLD HARMLESS</h2>

                <p className="mb-6">
                    Group and Hotel agree to defend, indemnify and hold each other harmless from and against all claims, costs, losses,
                    expenses, damages, actions, causes of action, and/or liabilities, including reasonable attorneys' fees arising out of or resulting
                    from: (i) any negligent or intentional acts or omissions committed by the indemnifying entity or any contractors hired or engaged by the
                    indemnifying entity in connection with the performance of the entity's respective obligations under this Agreement; or (ii) any
                    breach or by the indemnifying entity of its obligations under this Agreement titled "Compliance with Laws" or
                    "Privacy of Personal Information." The liability of both parties under any circumstances shall not exceed the total contracted
                    value paid under the agreement.
                </p>

                <h2 className="text-base font-bold mb-4">DAMAGE TO HOTEL PREMISES</h2>

                <p className="mb-6">
                    The client is liable for any damage caused to <EditableField>{formData.hotelNameForDamage}</EditableField> (the "Hotel"), property or equipment by the
                    client or contractor of the client or the client's guests attending the event and the client shall reimburse the hotel for any such
                    damage that may be caused.
                </p>

                <h2 className="text-base font-bold mb-4">LIMITATION OF LIABILITY</h2>

                <p className="mb-6">
                    Except for damages covered by the indemnifying entity's indemnification obligations as set forth in the Section titled
                    "Indemnification and Hold Harmless," neither entity shall be liable to the other for any special, indirect, incidental,
                    consequential, punitive or exemplary damages even if such entity has knowledge of the possibility of such damages, provided
                    that in no event shall either entity be liable to the other for any lost profits.
                </p>

                <h2 className="text-base font-bold mb-4">GOVERNING LAWS, JURISDICTION AND DISPUTE RESOLUTION</h2>

                <p className="mb-6">
                    This Agreement, the construction and enforcement of its terms and the interpretation of the rights and duties of the parties
                    hereto shall be subject to and governed by the laws of India. The parties hereby submit to the exclusive jurisdiction of the
                    courts of <EditableField>{formData.jurisdiction}</EditableField> only. If any dispute or difference shall at any time arise between the Parties relating to or arising
                    out of the terms of this Agreement (whether during the continuance of this Agreement or upon or after its termination), and no
                    amicable resolution is reached within a period of Thirty (30) days. Such disputes and/or differences shall be
                    subject to the exclusive jurisdiction of the courts of <EditableField>{formData.jurisdiction}</EditableField> only.
                </p>

                <h2 className="text-base font-bold mb-4">DECOR, PRODUCTION & TECHNICAL GUIDELINES</h2>

                <ul className="list-disc ml-8 mb-6">
                    <li>Decor must comply with venue guidelines</li>
                    <li>No drilling, nailing, or permanent fixing</li>
                    <li>Setup and dismantling timings are mandatory</li>
                    <li>Poolside and restricted areas require written permission</li>
                </ul>

                <h2 className="text-base font-bold mb-4">AUDIO, LIGHT & DRONE POLICY</h2>

                <ul className="list-disc ml-8 mb-6">
                    <li>Sound restrictions as per local authority norms</li>
                    <li>DJ/music cutoff time: <EditableField>{formData.djCutoffTime}</EditableField></li>
                    <li>Drone usage allowed only with written approval and legal permits</li>
                    <li>Poolside and restricted areas excluded unless permitted</li>
                </ul>

                <h2 className="text-base font-bold mb-4">LIABILITY & DAMAGES</h2>

                <ul className="list-disc ml-8 mb-6">
                    <li>Any damage caused by guests or vendors will be chargeable</li>
                    <li>Venue and Agency are not responsible for loss of personal belongings</li>
                    <li>Client indemnifies venue and agency against misconduct or violations</li>
                </ul>

                <div className="page-footer">
                    <div className="text-left"><EditableField>{formData.clientName || 'CLIENT NAME'}</EditableField></div>
                    <div className="text-right">MS. SHIVANI</div>
                </div>
            </div>

            {/* PAGE BREAK */}
            <div className="page-break"></div>

            {/* PAGE 5 - LICENSES & SIGNATURES */}
            <div className="page-5 mb-8">
                <h2 className="text-base font-bold mb-4">LICENSES & PERMISSIONS POLICY (HOTEL GUIDELINES)</h2>

                <p className="mb-2">All statutory licences including but not limited to:</p>

                <ul className="list-disc ml-8 mb-4">
                    <li>Liquor license</li>
                    <li>PPL</li>
                    <li>IPRS</li>
                    <li>NOVEX</li>
                    <li>Sound license and any kind off other license.</li>
                </ul>

                <p className="mb-1">Shall be arranged and paid for by the Client.</p>
                <p className="mb-6">The Management Agency and Hotel shall not be liable for denial or delay of approvals.</p>

                <h2 className="text-base font-bold mb-4">ENTIRE AGREEMENT</h2>

                <p className="mb-1">This document constitutes the entire agreement and supersedes all prior discussions.</p>
                <p className="mb-6">Any amendment must be in writing and signed by the Management Agency.</p>

                <h2 className="text-base font-bold mb-4">
                    AGREED AND ACCEPTED BY <EditableField>{formData.clientName}</EditableField>. AND SHAADI PLATFORM BY NOSH N SHOTS.
                </h2>

                <table className="agreement-table w-full mb-8">
                    <tbody>
                        <tr>
                            <td className="border border-black p-2 w-1/2" colSpan="2">
                                <div className="h-16"></div>
                            </td>
                            <td className="border border-black p-2 w-1/2" colSpan="2">
                                <div className="h-16"></div>
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold w-1/4">Signature</td>
                            <td className="border border-black p-2 w-1/4">Date</td>
                            <td className="border border-black p-2 font-bold w-1/4">Signature</td>
                            <td className="border border-black p-2 w-1/4">Date</td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">SHIVANI S BHARDWAJ</td>
                            <td className="border border-black p-2"></td>
                            <td className="border border-black p-2"><EditableField>{formData.clientName || 'CLIENT NAME'}</EditableField></td>
                            <td className="border border-black p-2"></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">DIRECTOR</td>
                            <td className="border border-black p-2"></td>
                            <td className="border border-black p-2"><EditableField>{formData.email || 'EMAIL'}</EditableField></td>
                            <td className="border border-black p-2"></td>
                        </tr>
                        <tr>
                            <td className="border border-black p-2 font-bold">SHAADI PLATFORM BY NOSH N SHOTS</td>
                            <td className="border border-black p-2"></td>
                            <td className="border border-black p-2"><EditableField>{formData.contactNo || 'CONTACT NO'}</EditableField></td>
                            <td className="border border-black p-2"></td>
                        </tr>
                    </tbody>
                </table>

                <div className="page-footer">
                    <div className="text-left"><EditableField>{formData.clientName || 'CLIENT NAME'}</EditableField></div>
                    <div className="text-right">MS. SHIVANI</div>
                </div>
            </div>
        </div>
    );
};

export default AgreementPreview;
