// Fungsi untuk menghapus tag HTML dan truncate text
function stripHtml(html) {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
}

function truncateText(text, maxLength = 180) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
}

export { stripHtml, truncateText };
