import React from 'react';
import AJITHImg from './ajith.jpg';
import "./Home.css";


const Home= () => {
    return (
        <div className="home-container">
            <div className="vijay-card">
                <img
                    src={AJITHImg}
                    alt="Actor AJITH"
                    className="AJITH-image"
                />
                <div className="AJITH-info">
                    <h1>AJITH</h1>
                    <p>
                         widely known as vijay, is one of the most
                        popular actors and playback singers in Tamil cinema. Across a career
                        spanning decades, he has starred in numerous blockbuster films and built
                        a massive fan following for his screen presence, dance, and commercial
                        entertainers.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;