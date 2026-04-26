(function () {
    var countdown = 120;
    var countdownTimer = null;
    var countdownEl = document.getElementById('countdown');
    var captchaInput = document.getElementById('captchaInput');
    var showDetailBtn = document.getElementById('showDetailBtn');
    var clearBtn = document.getElementById('clearBtn');
    var refreshCaptchaBtn = document.getElementById('refreshCaptcha');
    var errorMsg = document.getElementById('errorMsg');

    function startCountdown() {
        countdown = 120;
        updateCountdownDisplay();
        countdownTimer = setInterval(function () {
            countdown--;
            updateCountdownDisplay();
            if (countdown <= 0) {
                clearInterval(countdownTimer);
                showDetailBtn.disabled = true;
                errorMsg.textContent = '验证已超时，请重新扫码查验。';
                captchaInput.disabled = true;
            }
        }, 1000);
    }

    function updateCountdownDisplay() {
        if (countdownEl) {
            countdownEl.textContent = countdown;
        }
    }

    function showError(msg) {
        if (errorMsg) {
            errorMsg.textContent = msg;
        }
    }

    function clearError() {
        if (errorMsg) {
            errorMsg.textContent = '';
        }
    }

    function handleShowDetail() {
        clearError();
        var inputCode = captchaInput.value.trim();
        if (!inputCode) {
            showError('请输入验证码');
            return;
        }
        var correctCode = window.getCaptchaCode ? window.getCaptchaCode() : '';
        if (inputCode.toLowerCase() !== correctCode.toLowerCase()) {
            showError('验证码错误，请重新输入');
            if (window.refreshCaptcha) {
                window.refreshCaptcha();
            }
            captchaInput.value = '';
            captchaInput.focus();
            return;
        }
        window.location.href = 'detail.html';
    }

    function handleClear() {
        captchaInput.value = '';
        clearError();
        captchaInput.focus();
    }

    if (showDetailBtn) {
        showDetailBtn.addEventListener('click', handleShowDetail);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', handleClear);
    }

    if (refreshCaptchaBtn) {
        refreshCaptchaBtn.addEventListener('click', function () {
            if (window.refreshCaptcha) {
                window.refreshCaptcha();
            }
            clearError();
            captchaInput.value = '';
            captchaInput.focus();
        });
    }

    if (captchaInput) {
        captchaInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                handleShowDetail();
            }
        });
    }

    startCountdown();
})();
