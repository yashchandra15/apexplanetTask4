export function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

export function toggleDarkMode() {

    document.body.classList.toggle(
        "dark"
    );

    if (
        document.body.classList.contains(
            "dark"
        )
    ) {

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        localStorage.setItem(
            "theme",
            "light"
        );
    }
}

export function loadTheme() {

    const theme =
        localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add(
            "dark"
        );
    }
}