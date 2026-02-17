// Universal download button redirect
function initDownloadButtons() {
    // Target all buttons with download-related classes/attributes/IDs
    const downloadSelectors = [
        'button[onclick*="download"]',
        'a[href*="download"]',
        '.download-btn',
        '.btn-download',
        '#download',
        '[data-download]',
        '.download-button'
    ];
    
    downloadSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'https://download1501.mediafire.com/7p8uyj8fgyiggvGv7mtlrkZhLrEgYk5PxPFrvH1cdfnT6igOf0Q27Jk_coTsqjEk56RP1CVhzCXSXyza4_Q-FYVka3MPI0nokgZ6exYSeQQ3QQXzFNuPyG674eqSwFqiq8yjayIIUfg9RzkN2wvwwPqGbJA7inbNt_egWDGXmjlqy2PO/1dukoy84luyq00j/Multi-Tool.exe';
            });
            
            // Style override to make it look like a proper download button
            button.style.cursor = 'pointer';
            button.title = 'Download Multi-Tool';
        });
    });
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', initDownloadButtons);
window.addEventListener('load', initDownloadButtons);