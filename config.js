// 配置常量
const ANNOUNCEMENT_KEY = 'weather_avatar_announcement';
const UPDATE_DATE = '2026.04.17';
const COUNTER_API = 'https://avatar-counter.3466211450.workers.dev';

// 中文字体配置
const zhFonts = [
    { id: 'noto-sans', name: '思源黑体', family: 'Noto Sans SC', size: '90px', weight: '700' },
    { id: 'noto-serif', name: '思源宋体', family: 'Noto Serif SC', size: '90px', weight: '700' },
    { id: 'lxgw', name: '霞鹜文楷', family: 'LXGW WenKai', size: '95px', weight: 'normal' },
    { id: 'ysbth', name: '优设标题黑', family: '优设标题黑', size: '100px', weight: 'normal' },
    { id: 'dyh', name: '得意黑', family: 'SmileySans-Oblique', size: '95px', weight: 'normal' },
    { id: 'dymh', name: '抖音美好体', family: 'DouyinSansBold', size: '90px', weight: 'normal' },
    { id: 'jnmyt', name: '荆南麦圆体', family: '荆南麦圆体', size: '95px', weight: 'normal' },
    { id: 'alibaba', name: '阿里巴巴普惠体', family: 'Alibaba PuHuiTi 2.0', size: '90px', weight: 'normal' }
];

// 英文字体配置
const enFonts = [
    { id: 'abril', name: 'Aa', family: 'Abril Fatface', size: '85px' },
    { id: 'alfa', name: 'Aa', family: 'Alfa Slab One', size: '80px' },
    { id: 'archivo', name: 'Aa', family: 'Archivo Black', size: '85px' },
    { id: 'bebas', name: 'Aa', family: 'Bebas Neue', size: '100px' },
    { id: 'bungee', name: 'Aa', family: 'Bungee', size: '85px' },
    { id: 'bungeeShade', name: 'Aa', family: 'Bungee Shade', size: '75px' },
    { id: 'cinzel', name: 'Aa', family: 'Cinzel', size: '85px' },
    { id: 'comfortaa', name: 'Aa', family: 'Comfortaa', size: '90px' },
    { id: 'fredoka', name: 'Aa', family: 'Fredoka One', size: '90px' },
    { id: 'kanit', name: 'Aa', family: 'Kanit', size: '95px' },
    { id: 'lobster', name: 'Aa', family: 'Lobster', size: '95px' },
    { id: 'monoton', name: 'Aa', family: 'Monoton', size: '75px' },
    { id: 'montserrat', name: 'Aa', family: 'Montserrat Subrayada', size: '80px' },
    { id: 'orbitron', name: 'Aa', family: 'Orbitron', size: '80px' },
    { id: 'marker', name: 'Aa', family: 'Permanent Marker', size: '90px' },
    { id: 'press', name: '8b', family: 'Press Start 2P', size: '55px' },
    { id: 'righteous', name: 'Aa', family: 'Righteous', size: '90px' },
    { id: 'russo', name: 'Aa', family: 'Russo One', size: '90px' },
    { id: 'rye', name: 'Aa', family: 'Rye', size: '85px' },
    { id: 'shrikhand', name: 'Aa', family: 'Shrikhand', size: '85px' },
    { id: 'special', name: 'Aa', family: 'Special Elite', size: '85px' },
    { id: 'staatliches', name: 'Aa', family: 'Staatliches', size: '100px' },
    { id: 'teko', name: 'Aa', family: 'Teko', size: '110px' },
    { id: 'blackops', name: 'Aa', family: 'Black Ops One', size: '85px' }
];

// 天气主题数据
const weatherData = {
    zh: {
        sunny: { r: 255, g: 180, b: 60, icon: '☀️', name: '晴天', desc: '阳光明媚，适合出门' },
        cloudy: { r: 150, g: 160, b: 180, icon: '☁️', name: '多云', desc: '云层较厚，凉爽舒适' },
        rainy: { r: 70, g: 130, b: 200, icon: '🌧️', name: '雨天', desc: '细雨绵绵，记得带伞' },
        snowy: { r: 200, g: 220, b: 255, icon: '❄️', name: '雪天', desc: '雪花飘飘，注意保暖' },
        thunder: { r: 80, g: 60, b: 120, icon: '⚡', name: '雷暴', desc: '电闪雷鸣，注意安全' }
    },
    en: {
        sunny: { r: 255, g: 180, b: 60, icon: '☀️', name: 'Sunny', desc: 'Sunny day, perfect for outdoors' },
        cloudy: { r: 150, g: 160, b: 180, icon: '☁️', name: 'Cloudy', desc: 'Cloudy skies, cool and comfortable' },
        rainy: { r: 70, g: 130, b: 200, icon: '🌧️', name: 'Rainy', desc: 'Light rain, bring an umbrella' },
        snowy: { r: 200, g: 220, b: 255, icon: '❄️', name: 'Snowy', desc: 'Snow falling, stay warm' },
        thunder: { r: 80, g: 60, b: 120, icon: '⚡', name: 'Thunder', desc: 'Thunderstorm, stay safe' }
    }
};
