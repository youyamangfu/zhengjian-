(function () {
    var captchaCode = '';

    function generateCaptcha() {
        var canvas = document.getElementById('captchaCanvas');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        var width = canvas.width;
        var height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
        captchaCode = '';
        for (var i = 0; i < 4; i++) {
            captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        var bgGradient = ctx.createLinearGradient(0, 0, width, height);
        bgGradient.addColorStop(0, '#f0f4f8');
        bgGradient.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height);

        for (var j = 0; j < 3; j++) {
            ctx.beginPath();
            ctx.moveTo(Math.random() * width, Math.random() * height);
            ctx.lineTo(Math.random() * width, Math.random() * height);
            ctx.strokeStyle = 'rgba(150,150,150,0.4)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        for (var k = 0; k < 30; k++) {
            ctx.beginPath();
            ctx.arc(Math.random() * width, Math.random() * height, 1, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(150,150,150,0.5)';
            ctx.fill();
        }

        var colors = ['#2c3e50', '#8e44ad', '#2980b9', '#c0392b', '#16a085', '#d35400'];
        for (var m = 0; m < captchaCode.length; m++) {
            ctx.save();
            var x = 15 + m * 22;
            var y = 25 + Math.random() * 8 - 4;
            ctx.translate(x, y);
            ctx.rotate((Math.random() - 0.5) * 0.4);
            ctx.font = 'bold 22px Arial';
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillText(captchaCode[m], 0, 0);
            ctx.restore();
        }
    }

    window.getCaptchaCode = function () {
        return captchaCode;
    };

    window.refreshCaptcha = generateCaptcha;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', generateCaptcha);
    } else {
        generateCaptcha();
    }
})();
