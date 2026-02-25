// ============================================================
// DATA DEFINITIONS
// ============================================================

const LANDMARKS = [
    { id: 'topHead',    name: 'Top of Head',       desc: '头顶最高点' },
    { id: 'chinNeck',   name: 'Chin-Neck',         desc: '下巴与脖子交点 (颈根部)' },
    { id: 'rShoulder',  name: 'R. Shoulder',       desc: '右肩关节中心' },
    { id: 'rElbow',     name: 'R. Elbow',          desc: '右肘关节中心' },
    { id: 'rWrist',     name: 'R. Wrist',          desc: '右腕关节中心' },
    { id: 'rFingertip', name: 'R. Fingertip',      desc: '右手中指指尖' },
    { id: 'lShoulder',  name: 'L. Shoulder',       desc: '左肩关节中心' },
    { id: 'lElbow',     name: 'L. Elbow',          desc: '左肘关节中心' },
    { id: 'lWrist',     name: 'L. Wrist',          desc: '左腕关节中心' },
    { id: 'lFingertip', name: 'L. Fingertip',      desc: '左手中指指尖' },
    { id: 'rHip',       name: 'R. Hip',            desc: '右髋关节 (大转子)' },
    { id: 'lHip',       name: 'L. Hip',            desc: '左髋关节 (大转子)' },
    { id: 'rKnee',      name: 'R. Knee',           desc: '右膝关节中心' },
    { id: 'rAnkle',     name: 'R. Ankle',          desc: '右踝关节 (外踝)' },
    { id: 'rHeel',      name: 'R. Heel',           desc: '右脚跟' },
    { id: 'rToeTip',    name: 'R. Toe Tip',        desc: '右脚最长趾尖' },
    { id: 'lKnee',      name: 'L. Knee',           desc: '左膝关节中心' },
    { id: 'lAnkle',     name: 'L. Ankle',          desc: '左踝关节 (外踝)' },
    { id: 'lHeel',      name: 'L. Heel',           desc: '左脚跟' },
    { id: 'lToeTip',    name: 'L. Toe Tip',        desc: '左脚最长趾尖' },
];

const SEGMENTS = [
    { name: 'Head',            def: 'Top of head to chin-neck intersect', start: 'topHead',   end: 'chinNeck',   type: 'head' },
    { name: 'Trunk',           def: 'Base of neck to hip axis',           start: 'chinNeck',  end: '_hipAxis',   type: 'trunk' },
    { name: 'Right upper arm', def: 'Shoulder axis to elbow axis',        start: 'rShoulder', end: 'rElbow',     type: 'upperArm' },
    { name: 'Right forearm',   def: 'Elbow axis to wrist axis',           start: 'rElbow',    end: 'rWrist',     type: 'forearm' },
    { name: 'Right hand',      def: 'Wrist axis to finger tip',           start: 'rWrist',    end: 'rFingertip', type: 'hand' },
    { name: 'Left upper arm',  def: 'Shoulder axis to elbow axis',        start: 'lShoulder', end: 'lElbow',     type: 'upperArm' },
    { name: 'Left forearm',    def: 'Elbow axis to wrist axis',           start: 'lElbow',    end: 'lWrist',     type: 'forearm' },
    { name: 'Left hand',       def: 'Wrist axis to finger tip',           start: 'lWrist',    end: 'lFingertip', type: 'hand' },
    { name: 'Right thigh',     def: 'Hip axis to knee axis',              start: 'rHip',      end: 'rKnee',      type: 'thigh' },
    { name: 'Right shank',     def: 'Knee axis to ankle axis',            start: 'rKnee',     end: 'rAnkle',     type: 'shank' },
    { name: 'Right foot',      def: 'Heel to longest toe',                start: 'rHeel',     end: 'rToeTip',    type: 'foot' },
    { name: 'Left thigh',      def: 'Hip axis to knee axis',              start: 'lHip',      end: 'lKnee',      type: 'thigh' },
    { name: 'Left shank',      def: 'Knee axis to ankle axis',            start: 'lKnee',     end: 'lAnkle',     type: 'shank' },
    { name: 'Left foot',       def: 'Heel to longest toe',                start: 'lHeel',     end: 'lToeTip',    type: 'foot' },
];

const DEFAULT_ANTHRO = {
    male: {
        head:     { mass: 0.073, com: 0.464 },
        trunk:    { mass: 0.507, com: 0.438 },
        upperArm: { mass: 0.026, com: 0.491 },
        forearm:  { mass: 0.016, com: 0.418 },
        hand:     { mass: 0.007, com: 0.480 },
        thigh:    { mass: 0.103, com: 0.400 },
        shank:    { mass: 0.043, com: 0.418 },
        foot:     { mass: 0.015, com: 0.449 },
    },
    female: {
        head:     { mass: 0.082, com: 0.550 },
        trunk:    { mass: 0.452, com: 0.390 },
        upperArm: { mass: 0.029, com: 0.458 },
        forearm:  { mass: 0.016, com: 0.434 },
        hand:     { mass: 0.005, com: 0.468 },
        thigh:    { mass: 0.117, com: 0.428 },
        shank:    { mass: 0.053, com: 0.419 },
        foot:     { mass: 0.013, com: 0.500 },
    },
};

// ============================================================
// STATE
// ============================================================

const state = {
    image: null,
    imgW: 0,
    imgH: 0,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    canvasW: 0,
    canvasH: 0,
    landmarks: {},
    currentIdx: 0,
    placementOrder: [],
    dragging: null,
    panning: false,
    panStartMouse: null,
    panStartOffset: null,
    gender: 'male',
    anthro: [],
    mouseImgPos: null,
};

// ============================================================
// DOM REFS
// ============================================================

const $ = (id) => document.getElementById(id);
const canvas = $('canvas');
const ctx = canvas.getContext('2d');
const canvasArea = $('canvasArea');
const uploadOverlay = $('uploadOverlay');
const fileInput = $('fileInput');
const canvasToolbar = $('canvasToolbar');
const coordDisplay = $('coordDisplay');
const zoomLabel = $('zoomLabel');
const imgSizeEl = $('imgSize');
const mouseCoordsEl = $('mouseCoords');
const guideBadge = $('guideBadge');
const guideName = $('guideName');
const guideDesc = $('guideDesc');
const progressFill = $('progressFill');
const landmarkListEl = $('landmarkList');
const landmarkCountEl = $('landmarkCount');
const dataBody = $('dataBody');
const dataFoot = $('dataFoot');
const undoBtn = $('undoBtn');
const resetBtn = $('resetBtn');
const newImageBtn = $('newImageBtn');
const exportCsvBtn = $('exportCsvBtn');
const saveImgBtn = $('saveImgBtn');
const genderToggle = $('genderToggle');

// ============================================================
// INIT
// ============================================================

function init() {
    initAnthro();
    buildLandmarkList();
    buildDataTable();
    updateUI();
    setupEvents();
    resizeCanvas();
}

function initAnthro() {
    const defaults = DEFAULT_ANTHRO[state.gender];
    state.anthro = SEGMENTS.map((seg) => ({
        mass: defaults[seg.type].mass,
        com: defaults[seg.type].com,
    }));
}

// ============================================================
// EVENTS
// ============================================================

function setupEvents() {
    fileInput.addEventListener('change', (e) => {
        if (e.target.files[0]) loadImage(e.target.files[0]);
    });

    canvasArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadOverlay.classList.add('drag-over');
    });
    canvasArea.addEventListener('dragleave', () => {
        uploadOverlay.classList.remove('drag-over');
    });
    canvasArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadOverlay.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) loadImage(file);
    });

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    $('zoomInBtn').addEventListener('click', () => zoomView(1.25));
    $('zoomOutBtn').addEventListener('click', () => zoomView(1 / 1.25));
    $('fitBtn').addEventListener('click', fitToView);

    genderToggle.addEventListener('click', (e) => {
        const btn = e.target.closest('.gender-btn');
        if (!btn || btn.dataset.gender === state.gender) return;
        state.gender = btn.dataset.gender;
        genderToggle.querySelectorAll('.gender-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        initAnthro();
        refreshDataInputs();
        recalcAndRender();
    });

    undoBtn.addEventListener('click', undo);
    resetBtn.addEventListener('click', resetAll);
    newImageBtn.addEventListener('click', () => { fileInput.value = ''; fileInput.click(); });
    exportCsvBtn.addEventListener('click', exportCSV);
    saveImgBtn.addEventListener('click', saveAnnotatedImage);

    new ResizeObserver(() => { resizeCanvas(); if (state.image) render(); }).observe(canvasArea);

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
    });
}

// ============================================================
// IMAGE LOADING
// ============================================================

function loadImage(file) {
    state.landmarks = {};
    state.placementOrder = [];
    state.currentIdx = 0;

    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            state.image = img;
            state.imgW = img.naturalWidth;
            state.imgH = img.naturalHeight;
            uploadOverlay.style.display = 'none';
            canvasToolbar.style.display = 'flex';
            coordDisplay.style.display = 'flex';
            imgSizeEl.textContent = `${state.imgW} × ${state.imgH}`;
            fitToView();
            updateUI();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// ============================================================
// CANVAS RESIZE
// ============================================================

function resizeCanvas() {
    const rect = canvasArea.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    state.canvasW = rect.width;
    state.canvasH = rect.height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// ============================================================
// VIEW TRANSFORM
// ============================================================

function imageToCanvas(ix, iy) {
    return { x: ix * state.scale + state.offsetX, y: iy * state.scale + state.offsetY };
}

function canvasToImage(cx, cy) {
    return { x: (cx - state.offsetX) / state.scale, y: (cy - state.offsetY) / state.scale };
}

function fitToView() {
    if (!state.image) return;
    const pad = 20;
    state.scale = Math.min((state.canvasW - pad * 2) / state.imgW, (state.canvasH - pad * 2) / state.imgH);
    state.offsetX = (state.canvasW - state.imgW * state.scale) / 2;
    state.offsetY = (state.canvasH - state.imgH * state.scale) / 2;
    updateZoomLabel();
    render();
}

function zoomView(factor, cx, cy) {
    if (!state.image) return;
    cx = cx ?? state.canvasW / 2;
    cy = cy ?? state.canvasH / 2;
    const ip = canvasToImage(cx, cy);
    state.scale = Math.max(0.05, Math.min(30, state.scale * factor));
    state.offsetX = cx - ip.x * state.scale;
    state.offsetY = cy - ip.y * state.scale;
    updateZoomLabel();
    render();
}

function updateZoomLabel() {
    const fitScale = Math.min(state.canvasW / state.imgW, state.canvasH / state.imgH);
    zoomLabel.textContent = Math.round((state.scale / fitScale) * 100) + '%';
}

// ============================================================
// MOUSE INTERACTION
// ============================================================

function mousePos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
}

function findNearby(cp, threshold) {
    threshold = threshold || 14;
    let best = null, bestD = threshold;
    for (const [id, pos] of Object.entries(state.landmarks)) {
        const p = imageToCanvas(pos.x, pos.y);
        const d = Math.hypot(p.x - cp.x, p.y - cp.y);
        if (d < bestD) { bestD = d; best = id; }
    }
    return best;
}

function onMouseDown(e) {
    const cp = mousePos(e);

    // Right or middle button → pan
    if (e.button === 2 || e.button === 1) {
        state.panning = true;
        state.panStartMouse = cp;
        state.panStartOffset = { x: state.offsetX, y: state.offsetY };
        canvas.style.cursor = 'grabbing';
        return;
    }

    if (e.button !== 0 || !state.image) return;

    // Drag existing landmark
    const nearby = findNearby(cp);
    if (nearby) {
        state.dragging = nearby;
        canvas.style.cursor = 'grabbing';
        return;
    }

    // Place new landmark
    if (state.currentIdx < LANDMARKS.length) {
        const ip = canvasToImage(cp.x, cp.y);
        ip.x = Math.max(0, Math.min(state.imgW, ip.x));
        ip.y = Math.max(0, Math.min(state.imgH, ip.y));
        state.landmarks[LANDMARKS[state.currentIdx].id] = ip;
        state.placementOrder.push(LANDMARKS[state.currentIdx].id);
        advanceToNext();
        recalcAndRender();
        updateUI();
    }
}

function onMouseMove(e) {
    const cp = mousePos(e);
    const ip = canvasToImage(cp.x, cp.y);
    state.mouseImgPos = ip;

    if (state.image) {
        mouseCoordsEl.textContent = `x: ${Math.round(ip.x)}  y: ${Math.round(ip.y)}`;
    }

    if (state.panning) {
        state.offsetX = state.panStartOffset.x + (cp.x - state.panStartMouse.x);
        state.offsetY = state.panStartOffset.y + (cp.y - state.panStartMouse.y);
        render();
        return;
    }

    if (state.dragging) {
        state.landmarks[state.dragging] = {
            x: Math.max(0, Math.min(state.imgW, ip.x)),
            y: Math.max(0, Math.min(state.imgH, ip.y)),
        };
        recalcAndRender();
        updateLandmarkList();
        updateDataValues();
        return;
    }

    if (state.image) {
        canvas.style.cursor = findNearby(cp) ? 'grab' : 'crosshair';
    }
    render();
}

function onMouseUp() {
    state.dragging = null;
    state.panning = false;
    canvas.style.cursor = state.image ? 'crosshair' : 'default';
}

function onMouseLeave() {
    state.mouseImgPos = null;
    state.dragging = null;
    state.panning = false;
    canvas.style.cursor = state.image ? 'crosshair' : 'default';
    render();
}

function onWheel(e) {
    e.preventDefault();
    const cp = mousePos(e);
    zoomView(e.deltaY < 0 ? 1.12 : 1 / 1.12, cp.x, cp.y);
}

// ============================================================
// LANDMARK MANAGEMENT
// ============================================================

function advanceToNext() {
    for (let i = 0; i < LANDMARKS.length; i++) {
        if (!state.landmarks[LANDMARKS[i].id]) { state.currentIdx = i; return; }
    }
    state.currentIdx = LANDMARKS.length;
}

function undo() {
    if (!state.placementOrder.length) return;
    const id = state.placementOrder.pop();
    delete state.landmarks[id];
    const idx = LANDMARKS.findIndex((l) => l.id === id);
    if (idx >= 0) state.currentIdx = idx;
    recalcAndRender();
    updateUI();
}

function resetAll() {
    state.landmarks = {};
    state.placementOrder = [];
    state.currentIdx = 0;
    state.dragging = null;
    recalcAndRender();
    updateUI();
}

// ============================================================
// CALCULATIONS
// ============================================================

function hipAxis() {
    const r = state.landmarks.rHip, l = state.landmarks.lHip;
    return (r && l) ? { x: (r.x + l.x) / 2, y: (r.y + l.y) / 2 } : null;
}

function segPoints(seg) {
    const sp = seg.start === '_hipAxis' ? hipAxis() : state.landmarks[seg.start];
    const ep = seg.end   === '_hipAxis' ? hipAxis() : state.landmarks[seg.end];
    return (sp && ep) ? { start: sp, end: ep } : null;
}

function calcSegments() {
    return SEGMENTS.map((seg, i) => {
        const pts = segPoints(seg);
        if (!pts) return { seg, start: null, end: null, com: null, moment: null };
        const a = state.anthro[i];
        const cx = pts.start.x + (pts.end.x - pts.start.x) * a.com;
        const cy = pts.start.y + (pts.end.y - pts.start.y) * a.com;
        return {
            seg,
            start: pts.start,
            end: pts.end,
            com: { x: cx, y: cy },
            moment: { x: cx * a.mass, y: cy * a.mass },
        };
    });
}

function calcBodyCoM(results) {
    let mx = 0, my = 0, tm = 0;
    for (let i = 0; i < results.length; i++) {
        if (!results[i].com) return null;
        mx += results[i].moment.x;
        my += results[i].moment.y;
        tm += state.anthro[i].mass;
    }
    return tm > 0 ? { x: mx / tm, y: my / tm } : null;
}

function recalcAndRender() {
    render();
}

// ============================================================
// RENDERING
// ============================================================

function render() {
    ctx.clearRect(0, 0, state.canvasW, state.canvasH);
    if (!state.image) return;

    // Image
    const tl = imageToCanvas(0, 0);
    const sz = { w: state.imgW * state.scale, h: state.imgH * state.scale };
    ctx.drawImage(state.image, tl.x, tl.y, sz.w, sz.h);

    const results = calcSegments();

    drawSegmentLines(results);
    drawSegmentCoMs(results);
    drawBodyCoMMarker(results);
    drawLandmarks();

    if (state.mouseImgPos && state.currentIdx < LANDMARKS.length && !state.dragging && !state.panning) {
        drawCrosshair();
    }
}

function drawSegmentLines(results) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.setLineDash([]);
    for (const r of results) {
        if (!r.start) continue;
        const a = imageToCanvas(r.start.x, r.start.y);
        const b = imageToCanvas(r.end.x, r.end.y);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
    }
}

function drawLandmarks() {
    const R = 6;
    for (const [id, pos] of Object.entries(state.landmarks)) {
        const cp = imageToCanvas(pos.x, pos.y);
        const lm = LANDMARKS.find((l) => l.id === id);

        ctx.beginPath();
        ctx.arc(cp.x, cp.y, R, 0, Math.PI * 2);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (lm) {
            const label = lm.name;
            ctx.font = '10px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            const tx = cp.x + R + 4;
            const m = ctx.measureText(label);
            ctx.fillStyle = 'rgba(0,0,0,.65)';
            ctx.fillRect(tx - 2, cp.y - 7, m.width + 4, 14);
            ctx.fillStyle = '#fff';
            ctx.fillText(label, tx, cp.y);
        }
    }
}

function drawSegmentCoMs(results) {
    const S = 5;
    for (const r of results) {
        if (!r.com) continue;
        const cp = imageToCanvas(r.com.x, r.com.y);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cp.x - S, cp.y); ctx.lineTo(cp.x + S, cp.y);
        ctx.moveTo(cp.x, cp.y - S); ctx.lineTo(cp.x, cp.y + S);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, S, 0, Math.PI * 2);
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
}

function drawBodyCoMMarker(results) {
    const bc = calcBodyCoM(results);
    if (!bc) return;
    const cp = imageToCanvas(bc.x, bc.y);
    const S = 12;

    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cp.x - S, cp.y); ctx.lineTo(cp.x + S, cp.y);
    ctx.moveTo(cp.x, cp.y - S); ctx.lineTo(cp.x, cp.y + S);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cp.x, cp.y, S, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, sans-serif';
    const label = 'Body CoM';
    const m = ctx.measureText(label);
    ctx.fillStyle = 'rgba(0,0,0,.75)';
    ctx.fillRect(cp.x - m.width / 2 - 4, cp.y + S + 5, m.width + 8, 18);
    ctx.fillStyle = '#22c55e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, cp.x, cp.y + S + 8);
}

function drawCrosshair() {
    const cp = imageToCanvas(state.mouseImgPos.x, state.mouseImgPos.y);
    ctx.strokeStyle = 'rgba(255,255,0,.4)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(0, cp.y); ctx.lineTo(state.canvasW, cp.y);
    ctx.moveTo(cp.x, 0); ctx.lineTo(cp.x, state.canvasH);
    ctx.stroke();
    ctx.setLineDash([]);
}

// ============================================================
// UI UPDATES
// ============================================================

function updateUI() {
    updateGuide();
    updateLandmarkList();
    updateDataValues();
    updateButtons();
}

function updateGuide() {
    const placed = Object.keys(state.landmarks).length;
    const total = LANDMARKS.length;
    progressFill.style.width = (placed / total * 100) + '%';

    if (!state.image) {
        guideBadge.textContent = '—';
        guideName.textContent = 'Upload a photo to start';
        guideDesc.textContent = 'Select an image of yourself performing a physical activity.';
    } else if (state.currentIdx >= LANDMARKS.length) {
        guideBadge.textContent = '✓';
        guideName.textContent = 'All landmarks placed!';
        guideDesc.textContent = 'Drag any landmark to adjust. Export CSV or save annotated image.';
    } else {
        const lm = LANDMARKS[state.currentIdx];
        guideBadge.textContent = `${placed + 1}/${total}`;
        guideName.textContent = lm.name;
        guideDesc.textContent = lm.desc + ' — click on the photo to mark.';
    }
}

function buildLandmarkList() {
    landmarkListEl.innerHTML = '';
    LANDMARKS.forEach((lm, i) => {
        const li = document.createElement('li');
        li.className = 'landmark-item';
        li.innerHTML = `<span class="landmark-dot"></span><span class="lm-name">${lm.name}</span><span class="lm-coords"></span>`;
        li.addEventListener('click', () => {
            if (!state.image || state.landmarks[lm.id]) return;
            state.currentIdx = i;
            updateUI();
        });
        landmarkListEl.appendChild(li);
    });
}

function updateLandmarkList() {
    const placed = Object.keys(state.landmarks).length;
    landmarkCountEl.textContent = `(${placed}/${LANDMARKS.length})`;
    const items = landmarkListEl.querySelectorAll('.landmark-item');
    items.forEach((el, i) => {
        const lm = LANDMARKS[i];
        const pos = state.landmarks[lm.id];
        el.classList.toggle('placed', !!pos);
        el.classList.toggle('current', i === state.currentIdx && state.currentIdx < LANDMARKS.length);
        const coordSpan = el.querySelector('.lm-coords');
        coordSpan.textContent = pos ? `(${Math.round(pos.x)}, ${Math.round(pos.y)})` : '';
    });
}

// ---- Data Table ----

function buildDataTable() {
    dataBody.innerHTML = '';
    SEGMENTS.forEach((seg, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${seg.name}</td>
            <td class="def-cell">${seg.def}</td>
            <td><input type="number" step="0.0001" min="0" max="1" data-si="${i}" data-f="mass" value="${state.anthro[i].mass}"></td>
            <td><input type="number" step="0.0001" min="0" max="1" data-si="${i}" data-f="com" value="${state.anthro[i].com}"></td>
            <td class="coord-cell" data-c="sx">—</td>
            <td class="coord-cell" data-c="sy">—</td>
            <td class="coord-cell" data-c="ex">—</td>
            <td class="coord-cell" data-c="ey">—</td>
            <td class="result-cell" data-c="cx">—</td>
            <td class="result-cell" data-c="cy">—</td>
            <td class="result-cell" data-c="mx">—</td>
            <td class="result-cell" data-c="my">—</td>`;
        tr.querySelectorAll('input').forEach((inp) => {
            inp.addEventListener('input', () => {
                const v = parseFloat(inp.value);
                if (isNaN(v)) return;
                state.anthro[parseInt(inp.dataset.si)][inp.dataset.f] = v;
                recalcAndRender();
                updateDataValues();
            });
        });
        dataBody.appendChild(tr);
    });

    dataFoot.innerHTML = `<tr>
        <td colspan="4"><strong>Body CoM</strong></td>
        <td colspan="4"></td>
        <td class="result-cell" id="bcX">—</td>
        <td class="result-cell" id="bcY">—</td>
        <td class="result-cell" id="bmX">—</td>
        <td class="result-cell" id="bmY">—</td>
    </tr>`;
}

function refreshDataInputs() {
    dataBody.querySelectorAll('input').forEach((inp) => {
        const i = parseInt(inp.dataset.si);
        inp.value = state.anthro[i][inp.dataset.f];
    });
    updateDataValues();
}

function updateDataValues() {
    const results = calcSegments();
    const rows = dataBody.querySelectorAll('tr');

    rows.forEach((row, i) => {
        const r = results[i];
        const set = (col, val) => { const c = row.querySelector(`[data-c="${col}"]`); if (c) c.textContent = val; };
        if (r.start) { set('sx', Math.round(r.start.x)); set('sy', Math.round(r.start.y)); }
        else { set('sx', '—'); set('sy', '—'); }
        if (r.end) { set('ex', Math.round(r.end.x)); set('ey', Math.round(r.end.y)); }
        else { set('ex', '—'); set('ey', '—'); }
        if (r.com) {
            set('cx', r.com.x.toFixed(1)); set('cy', r.com.y.toFixed(1));
            set('mx', r.moment.x.toFixed(1)); set('my', r.moment.y.toFixed(1));
        } else { set('cx', '—'); set('cy', '—'); set('mx', '—'); set('my', '—'); }
    });

    const bc = calcBodyCoM(results);
    const bcX = $('bcX'), bcY = $('bcY'), bmX = $('bmX'), bmY = $('bmY');
    if (bc) {
        bcX.textContent = bc.x.toFixed(1);
        bcY.textContent = bc.y.toFixed(1);
        let mx = 0, my = 0;
        results.forEach((r) => { if (r.moment) { mx += r.moment.x; my += r.moment.y; } });
        bmX.textContent = mx.toFixed(1);
        bmY.textContent = my.toFixed(1);
    } else {
        bcX.textContent = bcY.textContent = bmX.textContent = bmY.textContent = '—';
    }
}

function updateButtons() {
    const hasLm = state.placementOrder.length > 0;
    const allDone = state.currentIdx >= LANDMARKS.length;
    undoBtn.disabled = !hasLm;
    resetBtn.disabled = !hasLm;
    exportCsvBtn.disabled = !allDone;
    saveImgBtn.disabled = !state.image;
}

// ============================================================
// CSV EXPORT
// ============================================================

function exportCSV() {
    const results = calcSegments();
    const bc = calcBodyCoM(results);
    const h = [
        'Segment', 'Definition',
        'Segment mass / Total body mass', 'CoM position / Segment length',
        'Segment start position x', 'Segment start position y',
        'Segment end position x', 'Segment end position y',
        'Segment CoM position x', 'Segment CoM position y',
        'Segment moment x', 'Segment moment y',
    ];
    const rows = [h.join(',')];

    results.forEach((r, i) => {
        const a = state.anthro[i];
        rows.push([
            r.seg.name, `"${r.seg.def}"`,
            a.mass.toFixed(4), a.com.toFixed(4),
            r.start ? Math.round(r.start.x) : '', r.start ? Math.round(r.start.y) : '',
            r.end ? Math.round(r.end.x) : '', r.end ? Math.round(r.end.y) : '',
            r.com ? r.com.x.toFixed(1) : '', r.com ? r.com.y.toFixed(1) : '',
            r.moment ? r.moment.x.toFixed(1) : '', r.moment ? r.moment.y.toFixed(1) : '',
        ].join(','));
    });

    if (bc) {
        let mx = 0, my = 0;
        results.forEach((r) => { if (r.moment) { mx += r.moment.x; my += r.moment.y; } });
        rows.push(['Body CoM', '', '', '', '', '', '', '', bc.x.toFixed(1), bc.y.toFixed(1), mx.toFixed(1), my.toFixed(1)].join(','));
    }

    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'biomechanics_com.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// ============================================================
// SAVE ANNOTATED IMAGE
// ============================================================

function saveAnnotatedImage() {
    if (!state.image) return;
    const oc = document.createElement('canvas');
    oc.width = state.imgW;
    oc.height = state.imgH;
    const g = oc.getContext('2d');
    g.drawImage(state.image, 0, 0);

    const k = Math.max(state.imgW, state.imgH) / 1000;
    const lw = 2 * k, R = 6 * k, fs = Math.max(10, 10 * k);

    // Segment lines
    g.lineWidth = lw;
    g.strokeStyle = 'rgba(255,255,255,.5)';
    for (const seg of SEGMENTS) {
        const pts = segPoints(seg);
        if (!pts) continue;
        g.beginPath();
        g.moveTo(pts.start.x, pts.start.y);
        g.lineTo(pts.end.x, pts.end.y);
        g.stroke();
    }

    // Segment CoMs
    const results = calcSegments();
    const cS = 5 * k;
    for (const r of results) {
        if (!r.com) continue;
        g.strokeStyle = '#ef4444';
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(r.com.x - cS, r.com.y); g.lineTo(r.com.x + cS, r.com.y);
        g.moveTo(r.com.x, r.com.y - cS); g.lineTo(r.com.x, r.com.y + cS);
        g.stroke();
        g.beginPath();
        g.arc(r.com.x, r.com.y, cS, 0, Math.PI * 2);
        g.lineWidth = 1.5 * k;
        g.stroke();
    }

    // Body CoM
    const bc = calcBodyCoM(results);
    if (bc) {
        const bS = 10 * k;
        g.strokeStyle = '#22c55e';
        g.lineWidth = 3 * k;
        g.beginPath();
        g.moveTo(bc.x - bS, bc.y); g.lineTo(bc.x + bS, bc.y);
        g.moveTo(bc.x, bc.y - bS); g.lineTo(bc.x, bc.y + bS);
        g.stroke();
        g.beginPath();
        g.arc(bc.x, bc.y, bS, 0, Math.PI * 2);
        g.lineWidth = 2 * k;
        g.stroke();

        g.font = `bold ${12 * k}px sans-serif`;
        const label = 'Body CoM';
        const m = g.measureText(label);
        g.fillStyle = 'rgba(0,0,0,.7)';
        g.fillRect(bc.x - m.width / 2 - 4 * k, bc.y + bS + 4 * k, m.width + 8 * k, 18 * k);
        g.fillStyle = '#22c55e';
        g.textAlign = 'center';
        g.textBaseline = 'top';
        g.fillText(label, bc.x, bc.y + bS + 7 * k);
    }

    // Landmarks
    for (const [id, pos] of Object.entries(state.landmarks)) {
        const lm = LANDMARKS.find((l) => l.id === id);
        g.beginPath();
        g.arc(pos.x, pos.y, R, 0, Math.PI * 2);
        g.fillStyle = '#3b82f6';
        g.fill();
        g.strokeStyle = '#fff';
        g.lineWidth = lw;
        g.stroke();
        if (lm) {
            g.font = `${fs}px sans-serif`;
            g.textAlign = 'left';
            g.textBaseline = 'middle';
            const tx = pos.x + R + 4 * k;
            const m = g.measureText(lm.name);
            g.fillStyle = 'rgba(0,0,0,.6)';
            g.fillRect(tx - 2 * k, pos.y - 7 * k, m.width + 4 * k, 14 * k);
            g.fillStyle = '#fff';
            g.fillText(lm.name, tx, pos.y);
        }
    }

    oc.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'biomechanics_com_annotated.png';
        a.click();
        URL.revokeObjectURL(url);
    });
}

// ============================================================
// START
// ============================================================

init();
