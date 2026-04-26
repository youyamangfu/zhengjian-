(function () {
    var backBtn = document.getElementById('backBtn');

    if (backBtn) {
        backBtn.addEventListener('click', function () {
            window.location.href = 'index.html';
        });
    }
})();
