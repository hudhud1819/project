import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form28.css';

const Form28 = ({ onBack }) => {
    const [codingData, setCodingData] = useState({
        firstLevel: 'INSA',
        secondLevel: '01',
        serial: '001',
        year: 'Year'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCodingData({ ...codingData, [name]: value });
    };

    return (
        <div className="f28-page-wrapper">
            <div className="f28-layout-1200">
                {/* Header Section */}
                <div className="f28-header-container">
                    <DocumentHeader 
                        docTitle="FILE CODING FORM" 
                        docNo="OF/DG/028" 
                        issueNo="1" 
                        pageInfo="Page 1 of 1"
                    />
                </div>

                {/* Main Form Body - Precise 3D Recreation */}
                <div className="f28-main-body">
                    <div className="f28-visual-container">
                        
                        {/* 3D Binder Spine Illustration */}
                        <div className="f28-spine-3d">
                            <div className="f28-spine-face">
                                <div className="f28-segment seg-large">
                                    <input type="text" name="firstLevel" value={codingData.firstLevel} onChange={handleChange} />
                                </div>
                                <div className="f28-segment seg-small">
                                    <input type="text" name="secondLevel" value={codingData.secondLevel} onChange={handleChange} />
                                </div>
                                <div className="f28-segment seg-large">
                                    <input type="text" name="serial" value={codingData.serial} onChange={handleChange} />
                                </div>
                                <div className="f28-segment seg-medium">
                                    <input type="text" name="year" value={codingData.year} onChange={handleChange} />
                                </div>
                                <div className="f28-spine-hole">
                                    <div className="f28-circle-detail"></div>
                                </div>
                            </div>
                            {/* The 3D side panel effect */}
                            <div className="f28-spine-side"></div>
                        </div>

                        {/* Label Boxes with Pointers */}
                        <div className="f28-labels-stack">
                            <div className="f28-pointer-box">
                                <span className="f28-arrow-dot">...................▶</span>
                                <div className="f28-box-content">
                                    <p><strong>The First Level Category</strong></p>
                                    <p>Directorates/Centre/Service</p>
                                    <p className="f28-size-note">Font size 28</p>
                                </div>
                            </div>

                            <div className="f28-pointer-box">
                                <span className="f28-arrow-dot">...................▶</span>
                                <div className="f28-box-content">
                                    <p><strong>The Second Level Category</strong></p>
                                    <p>Records Classification Code</p>
                                </div>
                            </div>

                            <div className="f28-pointer-box">
                                <span className="f28-arrow-dot">...................▶</span>
                                <div className="f28-box-content">
                                    <p><strong>File Serial Number</strong></p>
                                    <p>Unique Number for Each File within Each Third Category</p>
                                    <p className="f28-size-note">Font size 28</p>
                                </div>
                            </div>

                            <div className="f28-pointer-box">
                                <span className="f28-arrow-dot">...................▶</span>
                                <div className="f28-box-content">
                                    <p><strong>Calendar Year the File Created</strong></p>
                                    <p className="f28-size-note">Font size 20</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Form Navigation */}
                <div className="f28-navigation">
                    <FormFooter onBack={onBack} onSubmit={() => console.log(codingData)} />
                </div>
            </div>
        </div>
    );
};

export default Form28;