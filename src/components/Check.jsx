import { useState } from "react";

function Check() {
    // Unikalne ID dla każdego elementu (od 1 do 9)
    const photos = [
        { id: 1, alt: "róża", filename: "obraz1.jpg", category: 1, downloads: 35 },
        { id: 2, alt: "kot", filename: "obraz1.jpg", category: 2, downloads: 35 },
        { id: 3, alt: "opel", filename: "obraz1.jpg", category: 3, downloads: 35 },
        { id: 4, alt: "mak", filename: "obraz1.jpg", category: 1, downloads: 35 },
        { id: 5, alt: "pies", filename: "obraz1.jpg", category: 2, downloads: 35 },
        { id: 6, alt: "ford", filename: "obraz1.jpg", category: 3, downloads: 35 },
        { id: 7, alt: "mleczyk", filename: "obraz1.jpg", category: 1, downloads: 35 },
        { id: 8, alt: "ptak", filename: "obraz1.jpg", category: 2, downloads: 35 },
        { id: 9, alt: "bmw", filename: "obraz1.jpg", category: 3, downloads: 35 }
    ];

    const [showFlowers, setShowFlowers] = useState(true);
    const [showAnimals, setShowAnimals] = useState(true);
    const [showCars, setShowCars] = useState(true);

    const filteredPhotos = photos.filter((photo) => {
        return (
            (photo.category === 1 && showFlowers) ||
            (photo.category === 2 && showAnimals) ||
            (photo.category === 3 && showCars)
        );
    });

    return (
        <>
            <h1>Wyszukiwanie</h1>
            
            <div className="form-check form-switch form-check-inline">
                <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="flowers"
                    checked={showFlowers}
                    onChange={(event) => setShowFlowers(event.target.checked)}
                />
                <label className="form-check-label" htmlFor="flowers">kwiaty</label>
            </div>

            <div className="form-check form-switch form-check-inline">
                <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="animals"
                    checked={showAnimals}
                    onChange={(event) => setShowAnimals(event.target.checked)}
                />
                <label className="form-check-label" htmlFor="animals">Zwierzęta</label>
            </div>

            <div className="form-check form-switch form-check-inline">
                <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="cars"
                    checked={showCars}
                    onChange={(event) => setShowCars(event.target.checked)}
                />
                <label className="form-check-label" htmlFor="cars">Samochody</label>
            </div>

            <div>
                {filteredPhotos.map((photo) => (
                    <div key={photo.id} className="d-inline-block" style={{ margin: "10px" }}>
                        <p>
                            {photo.alt}
                        </p>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Check;