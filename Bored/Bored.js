javascript:(async () => {
    const tab = window.open("about:blank", "_blank");

    try {
        if (!tab) throw new Error("Popup blocked.");

        const response = await fetch(
            "https://raw.githubusercontent.com/chinagreenelvis/Bookmarklets/main/Bored/websites.txt",
            { cache: "no-store" }
        );

        if (!response.ok)
            throw new Error("HTTP " + response.status);

        const urls = (await response.text())
            .split(/\r?\n/)
            .map(url => url.trim())
            .filter(url => url && !url.startsWith("#"))
            .map(url => /^https?:\/\//i.test(url)
                ? url
                : "https://" + url);

        if (!urls.length)
            throw new Error("Website list is empty.");

        const random = Math.floor(Math.random() * urls.length);
        tab.location.href = urls[random];

    } catch (error) {
        tab?.close();
        alert("Unable to load website list: " + error.message);
    }
})();
