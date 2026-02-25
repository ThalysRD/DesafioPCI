import { useEffect, useState } from "react"


export default function Clock(){

    const [seconds, setSeconds] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [hours, setHours] = useState(0);

    useEffect(() => {
        const now = new Date();
        setHours(now.getHours() % 12);
        setMinutes(now.getMinutes());
        setSeconds(now.getSeconds());
        const interval = setInterval(() => {
            const now = new Date();
            setHours(now.getHours() % 12);
            setMinutes(now.getMinutes());
            setSeconds(now.getSeconds());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const secondAngle = (seconds * 6); 
    const minuteAngle = (minutes * 6) + (seconds * 0.1); 
    const hourAngle = (hours * 30) + (minutes * 0.5);

    return(
        <>
            <div className="clock-container">
                <div className="circle">
                    {[...Array(60)].map((_, i) => {
                        const isHourMark = i % 5 === 0;
                        return (
                            <div
                                key={i}
                                className={isHourMark ? "minute-mark hour-mark" : "minute-mark"}
                                style={{ transform: `rotate(${i * 6}deg)` }}
                            ></div>
                        );
                    })}

                    <div className="hour hour1">1</div>
                    <div className="hour hour2">2</div>
                    <div className="hour hour3">3</div>
                    <div className="hour hour4">4</div>
                    <div className="hour hour5">5</div>
                    <div className="hour hour6">6</div>
                    <div className="hour hour7">7</div>
                    <div className="hour hour8">8</div>
                    <div className="hour hour9">9</div>
                    <div className="hour hour10">10</div>
                    <div className="hour hour11">11</div>
                    <div className="hour hour12">12</div>

                    <div className="center-dot"></div>

                    <div 
                        className="hand hour-hand" 
                        style={{ transform: `rotate(${hourAngle}deg)` }}
                    ></div>
                    <div 
                        className="hand minute-hand" 
                        style={{ transform: `rotate(${minuteAngle}deg)` }}
                    ></div>
                    <div 
                        className="hand second-hand" 
                        style={{ transform: `rotate(${secondAngle}deg)` }}
                    ></div>
                </div>
            </div>
        </>
)
}