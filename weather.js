import { fetchWeather } from "./api.js";
import { displayWeather } from "./ui.js";
import { displayError } from "./ui.js";

export async function getWeather() {

    const city =
        document.getElementById("city").value;

    if (!city) {
        displayError("Enter city name");
        return;
    }

    try {

        const data =
            await fetchWeather(city);

        displayWeather(data);

        localStorage.setItem(
            "lastCity",
            city
        );

    } catch {

        displayError(
            "Invalid city name"
        );
    }
}

export function loadLastCity() {

    const lastCity =
        localStorage.getItem("lastCity");

    if (lastCity) {

        document.getElementById("city").value =
            lastCity;

        getWeather();
    }
}