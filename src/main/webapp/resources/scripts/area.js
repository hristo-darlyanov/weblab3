

function parseLocaleFloat(str) {
    if (!str) return NaN;
    var normalized = String(str).trim().replace(',', '.');
    var n = parseFloat(normalized);
    return isNaN(n) ? NaN : n;
}

function getCanvas() {
    return document.getElementById('area');
}

function getScale() {
    var canvas = getCanvas();
    if (!canvas) return null;


    var size = Math.min(400, canvas.parentElement ? canvas.parentElement.clientWidth : 400);
    if (size <= 0) size = 400;
    canvas.width = size;
    canvas.height = size;

    var ctx = canvas.getContext('2d');


    var rSel = document.getElementById('mainForm:r');
    var rVal = rSel ? parseLocaleFloat(rSel.value) : 1.0;
    if (isNaN(rVal) || rVal <= 0) rVal = 1.0;


    var domainMax = 5;
    var unit = size / (domainMax * 2);
    var cx = size / 2;
    var cy = size / 2;

    return {
        canvas: canvas,
        ctx: ctx,
        size: size,
        cx: cx,
        cy: cy,
        unit: unit,
        r: rVal,
        domainMax: domainMax
    };
}

function drawAxes(scale) {
    var ctx = scale.ctx;
    var size = scale.size;
    var cx = scale.cx;
    var cy = scale.cy;
    var unit = scale.unit;
    var r = scale.r;

    ctx.clearRect(0, 0, size, size);


    ctx.save();
    ctx.strokeStyle = '#e5e7eb33';
    ctx.lineWidth = 1;
    for (var k = -scale.domainMax; k <= scale.domainMax; k++) {
        var gx = cx + k * unit;
        var gy = cy - k * unit;


        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, size);
        ctx.stroke();


        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(size, gy);
        ctx.stroke();
    }
    ctx.restore();


    ctx.save();
    ctx.strokeStyle = '#ffadad';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(size, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, size);
    ctx.stroke();


    ctx.beginPath();
    ctx.moveTo(size - 10, cy - 4);
    ctx.lineTo(size, cy);
    ctx.lineTo(size - 10, cy + 4);

    ctx.moveTo(cx - 4, 10);
    ctx.lineTo(cx, 0);
    ctx.lineTo(cx + 4, 10);
    ctx.fillStyle = '#ffaaaa';
    ctx.fill();


    ctx.fillStyle = '#ffacac';
    ctx.font = '12px sans-serif';

    var labels = [-r, -r / 2, r / 2, r];


    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    labels.forEach(function (v) {
        var x = cx + v * unit;
        if (x >= 0 && x <= size) {
            ctx.beginPath();
            ctx.moveTo(x, cy - 5);
            ctx.lineTo(x, cy + 5);
            ctx.stroke();
            if (v !== 0) ctx.fillText(String(v), x, cy + 6);
        }
    });


    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    labels.forEach(function (v) {
        var y = cy - v * unit;
        if (y >= 0 && y <= size) {
            ctx.beginPath();
            ctx.moveTo(cx - 5, y);
            ctx.lineTo(cx + 5, y);
            ctx.stroke();
            if (v !== 0) ctx.fillText(String(v), cx - 6, y);
        }
    });

    ctx.restore();
}

function drawRegion(scale) {
    var ctx = scale.ctx;
    var cx = scale.cx;
    var cy = scale.cy;
    var unit = scale.unit;
    var r = scale.r;

    ctx.save();
    ctx.fillStyle = 'rgba(186,37,235,0.3)';
    ctx.strokeStyle = 'rgba(235,37,126,0.8)';
    ctx.lineWidth = 2;


    ctx.beginPath();
    ctx.rect(
        cx - (r / 2) * unit,
        cy,
        (r / 2) * unit,
        r * unit
    );
    ctx.fill();
    ctx.stroke();


    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * unit, cy);
    ctx.arc(cx, cy, r * unit, 0, Math.PI / 2, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();


    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy - (r / 2) * unit);
    ctx.lineTo(cx + r * unit, cy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
}

function drawPoints(scale) {
    var ctx = scale.ctx;
    var cx = scale.cx;
    var cy = scale.cy;
    var unit = scale.unit;
    var currentR = scale.r;


    var rows = document.querySelectorAll('.results-table tbody tr');
    rows.forEach(function (tr) {
        var tds = tr.querySelectorAll('td');
        if (tds.length < 4) return;

        var x = parseLocaleFloat(tds[0].textContent);
        var y = parseLocaleFloat(tds[1].textContent);
        var r = parseLocaleFloat(tds[2].textContent);
        var hitText = (tds[3].textContent || '').trim();
        var hit = (hitText === 'Да') || (hitText.toLowerCase() === 'yes') || (hitText.toLowerCase() === 'true');

        if (isNaN(x) || isNaN(y) || isNaN(r)) return;


        if (Math.abs(r - currentR) > 0.001) return;

        var px = cx + x * unit;
        var py = cy - y * unit;

        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = hit ? '#16a34a' : '#dc2626';
        ctx.fill();
    });
}

function drawAll() {
    var scale = getScale();
    if (!scale) return;

    drawAxes(scale);
    drawRegion(scale);
    drawPoints(scale);
}


function handleCanvasClick(ev) {
    var scale = getScale();
    if (!scale) return;

    var canvas = scale.canvas;
    var rect = canvas.getBoundingClientRect();
    var px = ev.clientX - rect.left;
    var py = ev.clientY - rect.top;

    var x = (px - scale.cx) / scale.unit;
    var y = (scale.cy - py) / scale.unit;


    x = Math.max(-3, Math.min(5, x));
    y = Math.max(-5, Math.min(5, y));

    var hiddenX = document.getElementById('mainForm:hiddenX');
    var hiddenY = document.getElementById('mainForm:hiddenY');
    var submit = document.getElementById('mainForm:hiddenSubmit');

    if (!hiddenX || !hiddenY || !submit) return;

    hiddenX.value = x.toFixed(2);
    hiddenY.value = y.toFixed(2);

    submit.click();
}


function onAjaxEvent(data) {
    if (data.status === 'success') {
        drawAll();
    }
}


window.addEventListener('load', function () {
    var canvas = getCanvas();
    if (canvas) {
        canvas.addEventListener('click', handleCanvasClick);
    }
    drawAll();
});

window.addEventListener('resize', drawAll);
