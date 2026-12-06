
import styles from "./calculator.module.css";
import { useState } from "react";
const Calculator = () => {
    const [display, setDisplay] = useState("");

    const handleButtonClick = (value) => {
        if (value === "=") {
            try {
                setDisplay(eval(display).toString());
            } catch {
                setDisplay("Error");
            }
        } else {
            setDisplay(display + value);
        }
    };

    const handleClearButton = () => {
        setDisplay("");
    };

    return (
        <div className={styles.wrapper}>

            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}>Calculator</h1>
                </div>
            </header>
        
            <input type="text" className={styles.display}
                id="display"
                value={display}
                readOnly
            />

            <div className={styles.buttons}>
        
                <button className={styles.button} onClick={() => handleButtonClick("1")}>1</button>
                <button className={styles.button} onClick={() => handleButtonClick("2")}>2</button>
                <button className={styles.button} onClick={() => handleButtonClick("3")}>3</button>
                <button className={styles.operator} onClick={() => handleButtonClick("-")}>−</button>

                <button className={styles.button} onClick={() => handleButtonClick("4")}>4</button>
                <button className={styles.button} onClick={() => handleButtonClick("5")}>5</button>
                <button className={styles.button} onClick={() => handleButtonClick("6")}>6</button>
                <button className={styles.operator} onClick={() => handleButtonClick("*")}>×</button>

                <button className={styles.button} onClick={() => handleButtonClick("7")}>7</button>
                <button className={styles.button} onClick={() => handleButtonClick("8")}>8</button>
                <button className={styles.button} onClick={() => handleButtonClick("9")}>9</button>
                <button className={styles.operator} onClick={() => handleButtonClick("/")}>÷</button>

                <button className={styles.clear} onClick={handleClearButton}>C</button>
                <button className={styles.button} onClick={() => handleButtonClick("0")}>0</button>
                <button className={styles.equal} onClick={() => handleButtonClick("=")}>=</button>
                <button className={styles.operator} onClick={() => handleButtonClick("+")}>+</button>

            </div>
        </div>
    );
};

export default Calculator;

