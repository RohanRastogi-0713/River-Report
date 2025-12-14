import React from 'react';

const About = () => {
    return (
        <div className="container" style={{ padding: '3rem 1rem', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '1.5rem', color: 'var(--color-primary-dark)' }}>About River Report of India</h1>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Project Objective</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--color-text-muted)' }}>
                    This application was developed as an academic environmental studies project to provide a comprehensive,
                    accessible, and digital resource for students to understand the river systems of India.
                    The goal is to raise awareness about the geography, ecological significance, and the pollution challenges
                    facing our water bodies.
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Features</h2>
                <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--color-text-muted)' }}>
                    <li>Interactive Map visualization</li>
                    <li>Detailed analytical data on river pollution (BOD, DO, pH)</li>
                    <li>Comprehensive coverage of government conservation initiatives</li>
                    <li>Case studies of major river rejuvenation projects</li>
                    <li>Responsive design for mobile and desktop learning</li>
                </ul>
            </section>

            <section>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Sources & Acknowledgements</h2>
                <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-water)' }}>
                    <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                        <li><strong>Central Pollution Control Board (CPCB)</strong> – For water quality data.</li>
                        <li><strong>National Mission for Clean Ganga (NMCG)</strong> – For initiative details.</li>
                        <li><strong>India Water Portal</strong> – For geography and basin information.</li>
                        <li><strong>Ministry of Jal Shakti</strong> – For government scheme data.</li>
                    </ul>
                </div>
            </section>

            <section style={{ marginTop: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>Designed and Developed by</p>
                <h3 style={{ color: 'var(--color-primary)', marginTop: '0.25rem' }}>Rohan Rastogi</h3>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', color: 'var(--color-text-muted)' }}>Powered by eduSCOL</p>
            </section>
        </div>
    );
};

export default About;
