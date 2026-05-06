const menuBtn = document.getElementById("menu-btn");
    const sidebar = document.getElementById("sidebar");
    const closeBtn = document.getElementById("close-btn");

    // Open sidebar
    menuBtn.onclick = () => {
        sidebar.style.left = "0";
    };

    // Close sidebar
    closeBtn.onclick = () => {
        sidebar.style.left = "-260px";
    };

    // Optional: close when clicking a link
    document.querySelectorAll("#sidebar a").forEach(link => {
        link.addEventListener("click", () => {
            sidebar.style.left = "-260px";
        });
    });