"use client";

import React, { useState } from 'react';

type props = {
    isOpen?: boolean;
    onClose?: () => void;
    children?: React.ReactNode;
    batchDetails?: any;
    setBatchDetails?: (details: any) => void;
    selectedValidity?: any;
    activeTab?: 'ACHIEVER' | 'CHAMPION';
    setActiveTab?: (tab: 'ACHIEVER' | 'CHAMPION') => void;
}

const ValidityMonths: React.FC<props> = ({ isOpen, onClose, children, batchDetails, selectedValidity, activeTab, setActiveTab }) => {
    const [activeTabState, setActiveTabState] = useState<'ACHIEVER' | 'CHAMPION'>(activeTab || 'ACHIEVER');

    const tabs: ('ACHIEVER' | 'CHAMPION')[] = ['ACHIEVER', 'CHAMPION'];
    const handleActiveTabState = (tab: 'ACHIEVER' | 'CHAMPION') => {
        setActiveTabState(tab);
        if (setActiveTab) {
            setActiveTab(tab);
        }
    };
    if (!isOpen) return null;
   
    return (
        <div className="p-4 space-y-6">
            <div className="content-wrapper">
                <h1 className="text-2xl font-bold text-gray-800">
                    Sainik School 2025-26 Complete Live Foundation Batch for Class 6th
                </h1>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-4 border-b pb-2">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={handleActiveTabState.bind(null, tab)}
                        className={`capitalize px-4 py-2 rounded-t-md text-sm font-medium transition-all ${activeTab === tab
                                ? 'bg-orange-600 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* ACHIEBER Tab */}
            {activeTab === 'ACHIEVER' && (
                <div>
                    <h2 className='text-2xl font-bold'>Package includes</h2>
                    <table>
                        <tr>
                            <th>---</th>
                            <th>6 Months <br /> (Achiever) </th>
                            <th>Till Exam <br /> (12 Month) </th>
                        </tr>
                        <tr>
                            <td>Best Sainik Educators</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>LIVE+ Recorded classes</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Study Plan</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Test series</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Books</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Class Notes & PDF</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Live Mentorship</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Live Doubt Solving</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Community</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Pitara</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                    </table>
                </div>


            )}



            {/* CHAMPION Tab */}
            {activeTab === 'CHAMPION' && (
                <div>
                    <h2 className='text-2xl font-bold'>Package includes</h2>
                    <table>
                        <tr>
                            <th>---</th>
                            <th>6 Months <br /> (Achiever) </th>
                            <th>Till Exam <br /> (12 Month) </th>
                        </tr>
                        <tr>
                            <td>Best Sainik Educators</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>LIVE+ Recorded classes</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Study Plan</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Test series</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Books</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Class Notes & PDF</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Live Mentorship</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Live Doubt Solving</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Community</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                        <tr>
                            <td>Pitara</td>
                            <td>--</td>
                            <td>--</td>
                        </tr>
                    </table>
                </div>

            )}
            <p>
                Discover the benefits of Champion 12 Months <span className="underline text-primary"> Know More </span>
            </p>
            <br />
            <div>
                <p className="text-2xl font-bold">₹13199</p>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-amber-600 cursor-pointer">
                    BUY NOW
                </button>
            </div>
        </div>
    );
};

export default ValidityMonths;
