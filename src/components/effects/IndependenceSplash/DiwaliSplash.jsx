import { useEffect, useState } from "react";

import logo from "../../../assets/logos/CircuitES-logo.png";

import "./DiwaliSplash.css";


const DiwaliSplash = ({ onComplete }) => {

    const [visible, setVisible] = useState(true);
    const [closing, setClosing] = useState(false);


    useEffect(() => {

        /* =====================================================
           DIWALI DATE CHECK
        ===================================================== */

        const today = new Date();

        /*
         * Diwali 2026
         * 8 November 2026
         *
         * JavaScript:
         * November = 10
         */

        const isDiwali = 
            today.getFullYear() === 2026 &&
            today.getMonth() === 10 &&
            today.getDate() === 8;


            // const isDiwali = true; // TEMPORARY DEVELOPMENT PREVIEW

        /*
         * TEMPORARY DEVELOPMENT PREVIEW
         *
         * For local testing, replace the condition above with:
         *
         * const isDiwali = true;
         */


        /* =====================================================
           NOT DIWALI
        ===================================================== */

        if (!isDiwali) {

            setVisible(false);
            onComplete?.();

            return;

        }


        /* =====================================================
           SESSION STORAGE CHECK
        ===================================================== */

        const hasSeenDiwali =
            sessionStorage.getItem(
                "ces_diwali_splash_seen_2026"
            );


        if (hasSeenDiwali === "true") {

            setVisible(false);
            onComplete?.();

            return;

        }


        /* =====================================================
           SPLASH TIMERS
        ===================================================== */

        const closeTimer = setTimeout(() => {

            setClosing(true);

        }, 5400);


        const completeTimer = setTimeout(() => {

            sessionStorage.setItem(
                "ces_diwali_splash_seen_2026",
                "true"
            );

            setVisible(false);
            onComplete?.();

        }, 6000);


        /* =====================================================
           CLEANUP
        ===================================================== */

        return () => {

            clearTimeout(closeTimer);
            clearTimeout(completeTimer);

        };

    }, []);


    /* =========================================================
       HIDE SPLASH
    ========================================================= */

    if (!visible) {
        return null;
    }


    return (

        <div
            className={`diwali-splash ${
                closing ? "is-closing" : ""
            }`}
        >

            {/* =================================================
                BACKGROUND GLOW
            ================================================= */}

            <div className="diwali-glow"></div>

            <div className="diwali-glow-secondary"></div>


            {/* =================================================
                RANGOLI DECORATION
            ================================================= */}

            <div className="diwali-rangoli">

                <div className="rangoli-ring rangoli-one"></div>

                <div className="rangoli-ring rangoli-two"></div>

                <div className="rangoli-ring rangoli-three"></div>

                <div className="rangoli-ring rangoli-four"></div>

                <div className="rangoli-center">
                    ✦
                </div>

            </div>


            {/* =================================================
                FLOATING PARTICLES
            ================================================= */}

            <div className="diwali-particles">

                <span>✦</span>
                <span>•</span>
                <span>✧</span>
                <span>✦</span>
                <span>•</span>
                <span>✧</span>
                <span>✦</span>
                <span>•</span>
                <span>✧</span>
                <span>✦</span>

            </div>


            {/* =================================================
                SIDE DIYAS
            ================================================= */}

            <div className="side-diya side-diya-left">

                <div className="side-flame"></div>
                <div className="side-diya-bowl"></div>

            </div>


            <div className="side-diya side-diya-right">

                <div className="side-flame"></div>
                <div className="side-diya-bowl"></div>

            </div>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <div className="diwali-content">


                {/* =================================================
                    MAIN DIYA
                ================================================= */}

                <div className="diwali-main-diya">

                    <div className="diya-aura"></div>

                    <div className="diya-flame">

                        <div className="diya-inner-flame"></div>

                    </div>

                    <div className="diya-wick"></div>

                    <div className="diya-bowl">

                        <div className="diya-oil"></div>

                    </div>

                    <div className="diya-base"></div>

                </div>


                {/* =================================================
                    CES LOGO
                ================================================= */}

                <div className="diwali-logo-wrap">

                    <img
                        src={logo}
                        alt="Circuits Energy System"
                        className="diwali-logo"
                    />

                </div>


                {/* =================================================
                    DIVIDER
                ================================================= */}

                <div className="diwali-divider">

                    <span></span>

                    <strong>✦</strong>

                    <span></span>

                </div>


                {/* =================================================
                    KICKER
                ================================================= */}

                <p className="diwali-kicker">

                    A FESTIVAL OF LIGHT • HOPE • NEW BEGINNINGS

                </p>


                {/* =================================================
                    MAIN TITLE
                ================================================= */}

                <h1 className="diwali-title">

                    Happy

                    <strong>
                        Diwali
                    </strong>

                </h1>


                {/* =================================================
                    DATE
                ================================================= */}

                <p className="diwali-date">

                    08 NOVEMBER 2026

                </p>


                {/* =================================================
                    FESTIVAL MESSAGE
                ================================================= */}

                <p className="diwali-quote">

                    May the light of Diwali illuminate
                    your path with happiness, prosperity
                    and endless possibilities.

                </p>


                {/* =================================================
                    CES MESSAGE
                ================================================= */}

                <p className="diwali-message">

                    Illuminating possibilities.
                    Building a brighter tomorrow.

                </p>


                {/* =================================================
                    MINI DECORATION
                ================================================= */}

                <div className="diwali-decoration">

                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>

                </div>

            </div>


            {/* =================================================
                BOTTOM BRAND
            ================================================= */}

            <div className="diwali-bottom">

                <span>
                    CIRCUITS ENERGY SYSTEM
                </span>

                <span className="diwali-dot">
                    •
                </span>

                <span>
                    INDIA
                </span>

            </div>

        </div>

    );

};


export default DiwaliSplash;