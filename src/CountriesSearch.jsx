import { useEffect, useState, useMemo } from "react";
import "./CountriesSearch.css"

const Card = ({ name, flag }) => {
    return (
        <div className="countryCard">
            <img src={flag} alt={name} height={"80px"} width={"80px"} />
            <h2>{name}</h2>
        </div>
    );
};

const API = "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";

const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};

export default function CountriesSearch() {
    const [search, setSearch] = useState("");
    const [allCountries, setAllCountries] = useState([]);
    const debouncedSearch = useDebounce(search, 4000);

    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((data) => setAllCountries(data))
            .catch((err) => {
                console.error("Error fetching data: ", err);
            });
    }, []);

    const filteredData = useMemo(() => {
        if (!debouncedSearch) {
            return allCountries;
        }
        const searchTerm = debouncedSearch.toLowerCase();
        return allCountries.filter(country =>
            country.common.toLowerCase().includes(searchTerm)
        );
    }, [debouncedSearch, allCountries]);


    return (
        <div>
            <nav style={{ textAlign: "center", margin: "20px", height: "20px" }}>
                <input
                    type="text"
                    value={search}
                    className="search"
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for countries..."
                    style={{ width: "80%", height: "50%", padding: "10px" }}
                />
            </nav>
            <div className="cardSection">
                {filteredData.length > 0 ? (
                    filteredData.map(({ common, png }) => (
                        <Card key={common} name={common} flag={png} />
                    ))
                ) : (
                    null
                )}
            </div>
        </div>
    );
}