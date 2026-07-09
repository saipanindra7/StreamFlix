// Load JSON Files
async function loadJSON(path) {

    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`Failed to load JSON: ${path}`);
    }

    return await response.json();

}

// Load HTML Files
async function loadHTML(path) {

    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`Failed to load HTML: ${path}`);
    }

    return await response.text();

}