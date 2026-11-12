import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function Egz() {

    const [adres, setAdres] = useState('');
    const [login, setLogin] = useState('');
    const [haslo, setHaslo] = useState('');
    const [auto, setAuto] = useState(true);
    const [dane, setDane] = useState(null);

    const zapisz = (e) => {
        e.preventDefault();
        setDane({ adres, login, haslo, auto });
    };

    return (
        <>
            <div>
                <h1>Menedżer haseł - wykonał</h1>
                <form onSubmit={zapisz}>
                    <div>
                        <label htmlFor="adres">Adres WWW:</label>
                        <input id="adres" type="text" className="form-control" placeholder="Adres strony WWW" onChange={(e) => setAdres(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="login">Login:</label>
                        <input id="login" type="text" className="form-control" placeholder="Twój login" onChange={(e) => setLogin(e.target.value)} />
                    </div>
                    <div className="form-check">
                        <input id="auto" type="checkbox" className="form-check-input" checked={auto} onChange={(e) => setAuto(e.target.checked)} />
                        <label htmlFor="auto" className="form-check-label">Wygeneruj hasło</label>
                    </div>
                    <div>
                        <label htmlFor="haslo">Hasło:</label>
                        <input id="haslo" type="password" className="form-control" disabled={auto} onChange={(e) => setHaslo(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-primary">Zapisz</button>
                </form>

            </div>
            {dane && (
                <div>
                    <p>Adres: {dane.adres}</p>
                    <p>Login: {dane.login}</p>
                    <p>{dane.auto ? 'Hasło automatycznie generowane' : `Hasło: ${dane.haslo}`}</p>
                </div>
            )}
        </>
    );
}

export default Egz;