// 全局状态
let currentLang = 'zh';
let currentStyle = 'realistic';
let currentFont = 'noto-sans';
let currentWeather = 'sunny';
let hue = 230, saturation = 56, value = 92;
let r = 102, g = 126, b = 234;
let progressInterval = null;

const preview = document.getElementById('preview');

// ========== 公告功能 ==========
function shouldShowAnnouncement() {
    const stored = localStorage.getItem(ANNOUNCEMENT_KEY);
    if (!stored) return true;
    const data = JSON.parse(stored);
    const today = new Date().toDateString();
    if (data.date !== today || data.updateDate !== UPDATE_DATE) return true;
    return !data.dontShow;
}

function saveAnnouncementState(dontShow) {
    const data = {
        date: new Date().toDateString(),
        dontShow: dontShow,
        updateDate: UPDATE_DATE
    };
    localStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(data));
}

function openAnnouncement() {
    document.getElementById('announcementModal').classList.add('active');
    document.getElementById('dontShowAgain').checked = false;
}

function closeAnnouncement(event) {
    if (!event || event.target.id === 'announcementModal') {
        const dontShow = document.getElementById('dontShowAgain').checked;
        saveAnnouncementState(dontShow);
        document.getElementById('announcementModal').classList.remove('active');
        if (dontShow) {
            document.getElementById('announcementBtn').classList.remove('has-new');
        }
    }
}

function initAnnouncement() {
    document.getElementById('updateTime').textContent = UPDATE_DATE;
    const stored = localStorage.getItem(ANNOUNCEMENT_KEY);
    if (!stored) {
        document.getElementById('announcementBtn').classList.add('has-new');
    } else {
        const data = JSON.parse(stored);
        if (data.updateDate !== UPDATE_DATE) {
            document.getElementById('announcementBtn').classList.add('has-new');
        }
    }
    if (shouldShowAnnouncement()) {
        setTimeout(() => openAnnouncement(), 500);
    }
}

// ========== 下载计数器 ==========
async function getDownloadCount() {
    try {
        const response = await fetch(`${COUNTER_API}/count`);
        const data = await response.json();
        document.getElementById('counterNumber').textContent = data.count.toLocaleString();
    } catch (e) {
        console.log('Counter not available:', e);
    }
}

async function incrementDownloadCount() {
    try {
        const response = await fetch(`${COUNTER_API}/increment`, { method: 'POST' });
        const data = await response.json();
        document.getElementById('counterNumber').textContent = data.count.toLocaleString();
        const counter = document.querySelector('.download-counter');
        if (counter) {
            counter.style.transform = 'scale(1.1)';
            setTimeout(() => counter.style.transform = 'scale(1)', 200);
        }
    } catch (e) {
        console.log('Counter increment failed:', e);
    }
}

// ========== 关于弹窗 ==========
function openAbout() {
    document.getElementById('aboutModal').classList.add('active');
}

function closeAbout(event) {
    if (!event || event.target.id === 'aboutModal') {
        document.getElementById('aboutModal').classList.remove('active');
    }
}

// ========== 主题切换 ==========
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('themeBtn').textContent = '☀️';
    }
}

// ========== 语言切换 ==========
function switchLang(lang) {
    currentLang = lang;
    document.body.setAttribute('lang', lang);
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', 
            (lang === 'zh' && btn.textContent === '中文') ||
            (lang === 'en' && btn.textContent === 'English')
        );
    });
    initFontButtons();
    updateWeatherDisplay();
    updatePreviewStyle();
    updateCounterLanguage();
}

function updateCounterLanguage() {
    const counterText = document.querySelector('.download-counter');
    if (counterText) {
        const zhSpan = counterText.querySelector('[data-lang="zh"]');
        const enSpan = counterText.querySelector('[data-lang="en"]');
        if (zhSpan && enSpan) {
            zhSpan.style.display = currentLang === 'zh' ? 'inline' : 'none';
            enSpan.style.display = currentLang === 'en' ? 'inline' : 'none';
        }
    }
}

// ========== 字体初始化 ==========
function initFontButtons() {
    const grid = document.getElementById('fontGrid');
    grid.innerHTML = '';
    const fonts = currentLang === 'zh' ? zhFonts : enFonts;
    const defaultFont = currentLang === 'zh' ? 'noto-sans' : 'abril';
    if (!fonts.find(f => f.id === currentFont)) currentFont = defaultFont;
    fonts.forEach((font) => {
        const btn = document.createElement('button');
        btn.className = `font-btn ${font.id === currentFont ? 'active' : ''}`;
        btn.dataset.font = font.id;
        btn.style.fontFamily = font.family;
        btn.style.fontSize = '14px';
        btn.textContent = font.name;
        btn.onclick = () => selectFont(font.id, btn);
        grid.appendChild(btn);
    });
}

function selectFont(fontId, btn) {
    document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFont = fontId;
    updatePreviewStyle();
}

// ========== 进度条 ==========
function showProgress() {
    const container = document.getElementById('progressContainer');
    const bar = document.getElementById('progressBar');
    container.classList.add('active');
    bar.classList.remove('complete');
    bar.style.width = '0%';
    let width = 0;
    progressInterval = setInterval(() => {
        width += 2;
        bar.style.width = width + '%';
        if (width >= 100) {
            clearInterval(progressInterval);
            bar.classList.add('complete');
            setTimeout(() => container.classList.remove('active'), 300);
        }
    }, 30);
}

function hideProgress() {
    const container = document.getElementById('progressContainer');
    const bar = document.getElementById('progressBar');
    clearInterval(progressInterval);
    bar.style.width = '100%';
    bar.classList.add('complete');
    setTimeout(() => container.classList.remove('active'), 300);
}

// ========== 天气功能 ==========
function setLoadingState() {
    const locationEl = document.getElementById('locationName').querySelector(`[data-lang="${currentLang}"]`);
    locationEl.dataset.originalText = locationEl.textContent;
    locationEl.textContent = currentLang === 'zh' ? '查询中...' : 'Loading...';
    document.getElementById('temperature').textContent = '?';
    const descEl = document.getElementById('weatherDesc').querySelector(`[data-lang="${currentLang}"]`);
    descEl.dataset.originalText = descEl.textContent;
    descEl.textContent = '?';
    document.getElementById('weatherIcon').textContent = '⏳';
}

function restoreLoadingState(locationName, weatherDesc, temp, icon) {
    document.getElementById('locationName').querySelector(`[data-lang="${currentLang}"]`).textContent = locationName;
    document.getElementById('temperature').textContent = temp;
    document.getElementById('weatherDesc').querySelector(`[data-lang="${currentLang}"]`).textContent = weatherDesc;
    document.getElementById('weatherIcon').textContent = icon;
}

async function searchWeather() {
    const city = document.getElementById('cityInput').value.split('/')[0].trim();
    if (!city) return;
    showProgress();
    setLoadingState();
    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${currentLang}&format=json`);
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
            alert(currentLang === 'zh' ? '未找到该城市' : 'City not found');
            hideProgress();
            return;
        }
        const { latitude, longitude, name } = geoData.results[0];
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`);
        const weatherDataRes = await weatherRes.json();
        const code = weatherDataRes.current.weather_code;
        const weatherType = getWeatherTypeFromCode(code);
        await waitForProgress();
        const locationDisplay = currentLang === 'zh' ? name + '市' : name;
        const tempDisplay = Math.round(weatherDataRes.current.temperature_2m) + '°';
        const data = weatherData[currentLang][weatherType];
        restoreLoadingState(locationDisplay, data.desc, tempDisplay, data.icon);
        applyRealWeatherTheme(weatherType, code);
    } catch (error) {
        console.log('Weather API failed, using fallback', error);
        await waitForProgress();
        fallbackWeather(city);
    }
}

function waitForProgress() {
    return new Promise(resolve => {
        const checkInterval = setInterval(() => {
            const bar = document.getElementById('progressBar');
            const width = parseFloat(bar.style.width) || 0;
            if (width >= 100) {
                clearInterval(checkInterval);
                resolve();
            }
        }, 50);
    });
}

function getWeatherTypeFromCode(code) {
    if (code === 0) return 'sunny';
    if (code >= 1 && code <= 3) return 'cloudy';
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'rainy';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snowy';
    if ([95, 96, 99].includes(code)) return 'thunder';
    return 'sunny';
}

function applyRealWeatherTheme(weatherType, code) {
    currentWeather = weatherType;
    const data = weatherData[currentLang][weatherType];
    document.querySelectorAll('.weather-theme-btn').forEach(btn => btn.classList.remove('active'));
    const weatherNames = { sunny: '晴天|Sunny', cloudy: '多云|Cloudy', rainy: '雨天|Rainy', snowy: '雪天|Snowy', thunder: '雷暴|Thunder' };
    const nameMatch = weatherNames[weatherType].split('|')[currentLang === 'zh' ? 0 : 1];
    document.querySelectorAll('.weather-theme-btn').forEach(btn => {
        if (btn.textContent.includes(nameMatch)) btn.classList.add('active');
    });
    r = data.r; g = data.g; b = data.b;
    updateFromRGB();
    preview.classList.remove('sunny', 'cloudy', 'rainy', 'snowy', 'thunder');
    preview.classList.add(weatherType);
}

function fallbackWeather(city) {
    const weathers = ['sunny', 'cloudy', 'rainy', 'snowy', 'thunder'];
    const randomWeather = weathers[Math.floor(Math.random() * weathers.length)];
    const temps = { sunny: 28, cloudy: 22, rainy: 18, snowy: -2, thunder: 20 };
    const data = weatherData[currentLang][randomWeather];
    const locationDisplay = currentLang === 'zh' ? city + '市' : city;
    const tempDisplay = temps[randomWeather] + '°';
    restoreLoadingState(locationDisplay, data.desc, tempDisplay, data.icon);
    applyRealWeatherTheme(randomWeather, 0);
}

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            () => searchWeather(),
            () => alert(currentLang === 'zh' ? '无法获取位置，请手动输入' : 'Unable to get location')
        );
    } else {
        alert(currentLang === 'zh' ? '浏览器不支持定位' : 'Geolocation not supported');
    }
}

function updateWeatherDisplay() {
    const data = weatherData[currentLang][currentWeather];
    document.getElementById('weatherIcon').textContent = data.icon;
    document.getElementById('weatherDesc').querySelector(`[data-lang="${currentLang}"]`).textContent = data.desc;
}

function applyWeatherTheme(weather) {
    applyRealWeatherTheme(weather, 0);
}

// ========== 颜色转换工具 ==========
function hsvToRgb(h, s, v) {
    s /= 100; v /= 100;
    const c = v * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = v - c;
    let r, g, b;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return [
        Math.round((r + m) * 255),
        Math.round((g + m) * 255),
        Math.round((b + m) * 255)
    ];
}

function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    let h = 0, s = max === 0 ? 0 : d / max, v = max;
    if (d !== 0) {
        switch (max) {
            case r: h = ((g - b) / d + 6) % 6; break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h *= 60;
    }
    return [h, s * 100, v * 100];
}

// ========== UI更新 ==========
function updateSVBackground() {
    const hueColor = hsvToRgb(hue, 100, 100);
    document.getElementById('svBox').style.background = `
        linear-gradient(to bottom, transparent, #000),
        linear-gradient(to right, #fff, rgb(${hueColor.join(',')}))
    `;
}

function updateFromHSV() {
    [r, g, b] = hsvToRgb(hue, saturation, value);
    updateUI();
}

function updateFromRGB() {
    [hue, saturation, value] = rgbToHsv(r, g, b);
    updateSVBackground();
    updateUI();
}

function updateUI() {
    const svBox = document.getElementById('svBox');
    document.getElementById('svCursor').style.left = (saturation / 100 * svBox.offsetWidth) + 'px';
    document.getElementById('svCursor').style.top = ((100 - value) / 100 * svBox.offsetHeight) + 'px';
    document.getElementById('svCursor').style.background = `rgb(${r},${g},${b})`;
    const hueSlider = document.getElementById('hueSlider');
    document.getElementById('hueThumb').style.left = (hue / 360 * hueSlider.offsetWidth) + 'px';
    document.getElementById('hueThumb').style.background = `hsl(${hue}, 100%, 50%)`;
    document.getElementById('redThumb').style.left = (r / 255 * document.getElementById('redTrack').offsetWidth) + 'px';
    document.getElementById('greenThumb').style.left = (g / 255 * document.getElementById('greenTrack').offsetWidth) + 'px';
    document.getElementById('blueThumb').style.left = (b / 255 * document.getElementById('blueTrack').offsetWidth) + 'px';
    document.getElementById('redValue').textContent = r;
    document.getElementById('greenValue').textContent = g;
    document.getElementById('blueValue').textContent = b;
    const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    document.getElementById('hexInput').value = hex;
    document.getElementById('rgbInput').value = `${r}, ${g}, ${b}`;
    updatePreviewStyle();
}

function updatePreviewStyle() {
    const fonts = currentLang === 'zh' ? zhFonts : enFonts;
    const fontData = fonts.find(f => f.id === currentFont) || fonts[0];
    preview.className = `preview style-${currentStyle} ${currentWeather}`;
    preview.style.fontFamily = fontData.family;
    preview.style.fontSize = fontData.size;
    if (fontData.weight) preview.style.fontWeight = fontData.weight;
    const color = `rgb(${r},${g},${b})`;
    preview.style.setProperty('--glass-color', color);
    const colors = {
        realistic: `linear-gradient(135deg, ${color} 0%, rgb(${Math.max(0,r-50)},${Math.max(0,g-50)},${Math.max(0,b-50)}) 100%)`,
        flat: color,
        glass: `rgba(${r},${g},${b},0.15)`
    };
    preview.style.background = colors[currentStyle];
    if (currentStyle === 'glass') {
        preview.style.boxShadow = `0 8px 32px rgba(${r},${g},${b},0.3), inset 0 0 30px rgba(255,255,255,0.2)`;
        preview.style.border = '2px solid rgba(255,255,255,0.4)';
        preview.style.color = color;
    } else if (currentStyle === 'realistic') {
        preview.style.boxShadow = `0 20px 40px rgba(${r},${g},${b},0.4)`;
        preview.style.border = 'none';
        preview.style.color = 'white';
    } else {
        preview.style.boxShadow = 'none';
        preview.style.border = 'none';
        preview.style.color = 'white';
    }
}

// ========== 事件监听 ==========
function setupEventListeners() {
    let isDraggingSV = false;
    const svBox = document.getElementById('svBox');
    svBox.addEventListener('mousedown', (e) => {
        isDraggingSV = true;
        updateSV(e);
        e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
        if (isDraggingSV) updateSV(e);
    });
    document.addEventListener('mouseup', () => isDraggingSV = false);

    function updateSV(e) {
        const rect = svBox.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        saturation = x * 100;
        value = (1 - y) * 100;
        updateFromHSV();
    }

    let isDraggingHue = false;
    const hueSlider = document.getElementById('hueSlider');
    hueSlider.addEventListener('mousedown', (e) => {
        isDraggingHue = true;
        updateHue(e);
        e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
        if (isDraggingHue) updateHue(e);
    });
    document.addEventListener('mouseup', () => isDraggingHue = false);

    function updateHue(e) {
        const rect = hueSlider.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        hue = x * 360;
        updateSVBackground();
        updateFromHSV();
    }

    const rgbTracks = [
        { id: 'redTrack', index: 0 },
        { id: 'greenTrack', index: 1 },
        { id: 'blueTrack', index: 2 }
    ];

    rgbTracks.forEach(({ id, index }) => {
        let isDragging = false;
        const track = document.getElementById(id);
        track.addEventListener('mousedown', (e) => {
            isDragging = true;
            updateRGB(e, index);
            e.preventDefault();
        });
        document.addEventListener('mousemove', (e) => {
            if (isDragging) updateRGB(e, index);
        });
        document.addEventListener('mouseup', () => isDragging = false);

        function updateRGB(e, idx) {
            const rect = track.getBoundingClientRect();
            const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            const val = Math.round(x * 255);
            if (idx === 0) r = val;
            else if (idx === 1) g = val;
            else b = val;
            updateFromRGB();
        }
    });

    document.getElementById('hexInput').addEventListener('change', (e) => {
        const hex = e.target.value.replace('#', '');
        if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
            r = parseInt(hex.substr(0, 2), 16);
            g = parseInt(hex.substr(2, 2), 16);
            b = parseInt(hex.substr(4, 2), 16);
            updateFromRGB();
        }
    });

    document.getElementById('rgbInput').addEventListener('change', (e) => {
        const parts = e.target.value.split(',').map(x => parseInt(x.trim()));
        if (parts.length === 3 && parts.every(x => !isNaN(x) && x >= 0 && x <= 255)) {
            [r, g, b] = parts;
            updateFromRGB();
        }
    });

    document.getElementById('nameInput').addEventListener('input', () => {
        const name = document.getElementById('nameInput').value;
        const parts = name.split('/');
        const initial = currentLang === 'zh' 
            ? (parts[0] ? parts[0][0] : '张')
            : (parts[1] ? parts[1].trim()[0].toUpperCase() : 'A');
        preview.querySelector('.letter').textContent = initial;
    });

    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentStyle = btn.dataset.style;
            updatePreviewStyle();
        });
    });
}

// ========== 下载功能 ==========
async function downloadAvatar() {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    const size = 400;
    const text = preview.querySelector('.letter').textContent;
    const fonts = currentLang === 'zh' ? zhFonts : enFonts;
    const fontData = fonts.find(f => f.id === currentFont) || fonts[0];
    const color = `rgb(${r},${g},${b})`;
    
    if (currentStyle === 'realistic') {
        const grd = ctx.createLinearGradient(0, 0, size, size);
        grd.addColorStop(0, color);
        grd.addColorStop(1, `rgb(${Math.max(0,r-50)},${Math.max(0,g-50)},${Math.max(0,b-50)})`);
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, size, size);
    } else if (currentStyle === 'flat') {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(size/2, size/2, size/2, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.fillStyle = '#0a0a1a';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = `rgba(${r},${g},${b},0.15)`;
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(40, 40, 320, 320, 40);
        ctx.fill();
        ctx.stroke();
    }
    
    const fontStyle = fontData.weight ? `${fontData.weight} ${fontData.size}` : fontData.size;
    ctx.font = `${fontStyle} "${fontData.family}"`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    if (currentStyle === 'glass') {
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 50;
    } else {
        ctx.fillStyle = 'white';
        if (currentStyle === 'realistic') {
            ctx.shadowColor = 'rgba(0,0,0,0.3)';
            ctx.shadowBlur = 15;
            ctx.shadowOffsetX = 4;
            ctx.shadowOffsetY = 4;
        }
    }
    
    const yOffset = currentLang === 'en' && currentFont === 'press' ? 15 : 20;
    ctx.fillText(text, size/2, size/2 + yOffset);
    
    const prefix = currentLang === 'zh' ? 'avatar' : 'avatar';
    const weatherName = weatherData[currentLang][currentWeather].name;
    const link = document.createElement('a');
    link.download = `${prefix}-${currentStyle}-${weatherName}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    
    await incrementDownloadCount();
    
    link.click();
}

// ========== 键盘事件 ==========
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAnnouncement();
        closeAbout();
    }
});

// ========== 初始化 ==========
function init() {
    initTheme();
    initFontButtons();
    updateSVBackground();
    setupEventListeners();
    updatePreviewStyle();
    getDownloadCount();
    updateCounterLanguage();
    initAnnouncement();
}

init();
