async function loadNavbar() {

    const html = await loadHTML("components/navbar.html");

    document.getElementById("navbar").innerHTML = html;

    // Initialize Lucide icons
    lucide.createIcons();

}

loadNavbar();