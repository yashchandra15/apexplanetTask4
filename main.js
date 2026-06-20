import {
    getWeather,
    loadLastCity
} from "./weather.js";

import {
    addTask,
    renderTasks,
    toggleTask,
    deleteTask
} from "./todo.js";

import {
    loadTheme,
    toggleDarkMode,
    scrollToTop
} from "./utils.js";

document.addEventListener(
"DOMContentLoaded",
()=>{

    loadTheme();

    loadLastCity();

    renderTasks();

    document
    .getElementById("themeBtn")
    ?.addEventListener(
        "click",
        toggleDarkMode
    );

    document
    .getElementById("topBtn")
    ?.addEventListener(
        "click",
        scrollToTop
    );

    document
    .getElementById("weatherForm")
    ?.addEventListener(
        "submit",
        (e)=>{
            e.preventDefault();
            getWeather();
        }
    );

    document
    .getElementById("todoForm")
    ?.addEventListener(
        "submit",
        (e)=>{
            e.preventDefault();
            addTask();
        }
    );
});

window.toggleTask =
toggleTask;

window.deleteTask =
deleteTask;