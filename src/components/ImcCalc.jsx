import { cacheSignal, useState } from 'react';

import "./ImcCalc.css"
import Button from './Button.jsx'

const ImcCalc = ({ calcImc }) => {

    const [heigth, setHeigth] = useState();
    const [weigth, setWeigth] = useState();

    const clearForm = (e) => {
        e.preventDefault()

        setHeigth("");
        setWeigth("");
    }

    const validDigits = (text) => {
        return text.replace(/[^0-9,]/g, "");
    };

    const handleHeigthChange = (e) => {

        const updateValue = validDigits(e.target.value)

        setHeigth(updateValue);
    }
    const handleWeigthChange = (e) => {

        const updateValue = validDigits(e.target.value)

        setWeigth(updateValue);
    }


    return (
        <div id="calc-container">
            <h2>Calculadora de IMC</h2>
            <form id="imc-form">
                <div className="form-inputs">
                    <div className="form-control">
                        <label htmlFor="heigth">Altura:</label>
                        <input type="text" name="heigth" id="heigth" placeholder="Exemplo: 1,75"
                            onChange={(e) => handleHeigthChange(e)}
                            value={heigth || ""} />
                    </div>
                    <div className="form-control">
                        <label htmlFor="weight">Peso:</label>
                        <input type="text" name="weigth" id="weigth" placeholder="Exemplo: 70,2"
                            onChange={(e) => handleWeigthChange(e)}
                            value={weigth || ""} />
                    </div>
                    <div className="action-control">
                        <Button id="calc-btn" action={(e) => calcImc(e, heigth, weigth)} text="Calcular" />
                        <Button id="clear-btn" action={clearForm} text="Limpar" />
                    </div>
                </div>
            </form>
        </div>
    )
}

export default ImcCalc
