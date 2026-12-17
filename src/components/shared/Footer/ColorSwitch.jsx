import React, { useEffect, useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import './colorSwitch.scss';

const ColorSwitch = () => {
    const [mode1, setMode1] = useState(() => localStorage.getItem("mode1"));
    const [showOptions, setShowOptions] = useState(false);
    console.log('mode1', mode1);

    const setPreferedTheme1 = () =>{
        const _mode1 = localStorage.getItem('mode1');
        if(_mode1){
            setMode1(_mode1);
        } 
        else{
            setMode1('theme-orange');
        }
    };

    useEffect(() => {
        window.addEventListener("storage", setPreferedTheme1);
        return() => {
            window.removeEventListener("storage", setPreferedTheme1);
        };
    }, []);

    useEffect(() => {
        if(mode1 === "theme-orange"){
            document.body.classList.add("theme-orange");
            document.body.classList.remove("theme-red", "theme-blue", "theme-green");
            localStorage.setItem("mode1", "theme-orange");
        }
        else if(mode1 === "theme-red"){
            document.body.classList.add("theme-red");
            document.body.classList.remove("theme-orange", "theme-blue", "theme-green");
            localStorage.setItem("mode1", "theme-red");
        }
        else if(mode1 === "theme-blue"){
            document.body.classList.add("theme-blue");
            document.body.classList.remove("theme-orange", "theme-red", "theme-green");
            localStorage.setItem("mode1", "theme-blue");
        }
        else if(mode1 === "theme-green"){
            document.body.classList.add("theme-green");
            document.body.classList.remove("theme-orange", "theme-blue", "theme-red");
            localStorage.setItem("mode1", "theme-green");
        }
    }, [mode1]);

    const setMode = (mode) => {
        setMode1(mode);
        setShowOptions(false);
    };

    return (
        <div className='colors'>
            <div className='selected-color' onClick={() => setShowOptions(!showOptions)}>
                {mode1 ? (
                    <div className={`circle ${mode1.split("-")[1]}`}></div>
                ) : (
                    <div className='placeholder'></div>
                )}
                <div className="circle-color">   
                </div>
                <div className="arrow">
                <IoIosArrowDown />
                </div>
            </div>
            {showOptions && (
                <div className='color-options'>
                    <div className='circle-container circle-container1' onClick={() => setMode("theme-orange")}>
                        <div className='circle circle1'></div>
                    </div>
                    <div className='circle-container circle-container2' onClick={() => setMode("theme-red")}>
                        <div className='circle circle2'></div>
                    </div>
                    <div className='circle-container circle-container3' onClick={() => setMode("theme-blue")}>
                        <div className='circle circle3'></div>
                    </div>
                    <div className='circle-container circle-container4' onClick={() => setMode("theme-green")}>
                        <div className='circle circle4'></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ColorSwitch;
