/**
 * 我的生活助手 - 主脚本文件
 * My Life Helper - Main JavaScript
 * 仓库: zhy
 */

// ==================== 名言数据 ====================
const quotes = [
    { text: "成功不是终点，失败也不是终结。唯有继续前行的勇气，才是最重要的。", author: "温斯顿·丘吉尔" },
    { text: "不要等待机会，而要创造机会。", author: "林肯" },
    { text: "你的时间有限，不要浪费在别人的生活里。", author: "史蒂夫·乔布斯" },
    { text: "没有人可以回到过去重新开始，但每个人都可以从现在开始创造全新的未来。", author: "玛丽亚·罗宾逊" },
    { text: "当你觉得为时已晚的时候，恰恰是最早的时候。", author: "哈佛校训" },
    { text: "求实创新，艰苦奋斗。", author: "太原理工大学校训" },
    { text: "宝剑锋从磨砺出，梅花香自苦寒来。", author: "古训" },
    { text: "天行健，君子以自强不息。", author: "周易" },
    { text: "路漫漫其修远兮，吾将上下而求索。", author: "屈原" },
    { text: "生活不是等待暴风雨过去，而是学会在雨中跳舞。", author: "维维安·格林" }
];

// ==================== 全局变量 ====================
let currentQuoteIndex = 0;
let todayTasks = [];
let tomorrowTasks = [];

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    createCircles();
    updateGreeting();
    setInterval(nextQuote, 12000);
    
    // 添加过渡效果
    document.getElementById('quote').style.transition = 'opacity 0.3s ease';
    document.getElementById('author').style.transition = 'opacity 0.3s ease';
    
    // 控制台欢迎信息
    console.log('%c🌈 欢迎使用生活助手！', 'font-size: 20px; color: #667eea; font-weight: bold;');
    console.log('%c太原理工大学 - 求实创新，艰苦奋斗', 'font-size: 14px; color: #764ba2;');
});

// ==================== 更新问候语 ====================
function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    if (hour < 6) greeting = '夜深了，注意休息哦~ 🌙';
    else if (hour < 9) greeting = '早上好！新的一天开始啦~ ☀️';
    else if (hour < 12) greeting = '上午好！保持专注，继续加油~ 💪';
    else if (hour < 14) greeting = '中午好！记得吃午饭休息一下~ 🍱';
    else if (hour < 18) greeting = '下午好！下午茶时间到~ ☕';
    else if (hour < 22) greeting = '晚上好！今天辛苦了~ 🌆';
    else greeting = '夜深了，早点休息吧~ 🌙';
    document.getElementById('greeting').textContent = greeting;
}

// ==================== 更新日期时间 ====================
function updateDateTime() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const time = now.toLocaleTimeString('zh-CN');
    document.getElementById('dateTime').textContent = now.toLocaleDateString('zh-CN', options) + ' ' + time;
}

// ==================== 切换标签 ====================
function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    event.target.closest('.nav-tab').classList.add('active');
    document.getElementById(tabName + '-tab').classList.add('active');
}

// ==================== 切换名言 ====================
function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    const quote = quotes[currentQuoteIndex];
    
    const quoteEl = document.getElementById('quote');
    const authorEl = document.getElementById('author');
    
    quoteEl.style.opacity = 0;
    authorEl.style.opacity = 0;
    
    setTimeout(() => {
        quoteEl.textContent = quote.text;
        authorEl.textContent = '—— ' + quote.author;
        quoteEl.style.opacity = 1;
        authorEl.style.opacity = 1;
    }, 300);
}

// ==================== 添加任务 ====================
function addTask(type) {
    const input = document.getElementById(type + 'Input');
    const text = input.value.trim();
    
    if (!text) return;
    
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    if (type === 'today') {
        todayTasks.push(task);
    } else {
        tomorrowTasks.push(task);
    }
    
    input.value = '';
    saveTasks();
    renderTasks();
}

// ==================== 切换任务状态 ====================
function toggleTask(type, id) {
    const tasks = type === 'today' ? todayTasks : tomorrowTasks;
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        if (task.completed && type === 'today') {
            createConfetti();
        }
        saveTasks();
        renderTasks();
    }
}

// ==================== 删除任务 ====================
function deleteTask(type, id) {
    if (type === 'today') {
        todayTasks = todayTasks.filter(t => t.id !== id);
    } else {
        tomorrowTasks = tomorrowTasks.filter(t => t.id !== id);
    }
    saveTasks();
    renderTasks();
}

// ==================== 渲染任务 ====================
function renderTasks() {
    renderTaskList('today', todayTasks);
    renderTaskList('tomorrow', tomorrowTasks);
    updateProgress();
}

function renderTaskList(type, tasks) {
    const container = document.getElementById(type + 'Tasks');
    const countEl = document.getElementById(type + 'Count');
    const completedCount = tasks.filter(t => t.completed).length;
    
    countEl.textContent = `${completedCount}/${tasks.length} 项`;
    
    if (tasks.length === 0) {
        container.innerHTML = `
            <div class="text-center text-gray-400 py-8">
                <div class="text-4xl mb-2">${type === 'today' ? '📋' : '🌅'}</div>
                <p class="text-sm">${type === 'today' ? '今天还没有安排任务哦~' : '规划明天，让生活更有条理~'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = tasks.map(task => `
        <div class="task-item flex items-center gap-3 p-3 rounded-xl ${task.completed ? 'bg-gray-50' : 'bg-purple-50'} group">
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask('${type}', ${task.id})"
                   class="checkbox-modern">
            <span class="flex-1 text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}">${escapeHtml(task.text)}</span>
            <button onclick="deleteTask('${type}', ${task.id})" 
                    class="delete-btn w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200 transition-colors">
                ×
            </button>
        </div>
    `).join('');
}

// ==================== 更新进度 ====================
function updateProgress() {
    const total = todayTasks.length;
    const completed = todayTasks.filter(t => t.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('progressPercent').textContent = percentage + '%';
}

// ==================== 保存任务 ====================
function saveTasks() {
    localStorage.setItem('zhy_todayTasks', JSON.stringify(todayTasks));
    localStorage.setItem('zhy_tomorrowTasks', JSON.stringify(tomorrowTasks));
    localStorage.setItem('zhy_lastSaveDate', new Date().toDateString());
}

// ==================== 加载任务 ====================
function loadTasks() {
    const lastSaveDate = localStorage.getItem('zhy_lastSaveDate');
    const today = new Date().toDateString();
    
    if (lastSaveDate && lastSaveDate !== today) {
        // 新的一天，把昨天的明日任务转为今日任务
        const savedTomorrow = localStorage.getItem('zhy_tomorrowTasks');
        if (savedTomorrow) {
            todayTasks = JSON.parse(savedTomorrow).map(t => ({...t, completed: false}));
        }
        tomorrowTasks = [];
    } else {
        const savedToday = localStorage.getItem('zhy_todayTasks');
        const savedTomorrow = localStorage.getItem('zhy_tomorrowTasks');
        
        if (savedToday) todayTasks = JSON.parse(savedToday);
        if (savedTomorrow) tomorrowTasks = JSON.parse(savedTomorrow);
    }
    
    saveTasks();
    renderTasks();
}

// ==================== HTML转义 ====================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== 创建彩色粒子 ====================
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -20px;
                width: ${Math.random() * 12 + 6}px;
                height: ${Math.random() * 12 + 6}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 1000;
                animation: confettiFall 3s ease-out forwards;
            `;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

// ==================== 创建装饰圆圈 ====================
function createCircles() {
    const container = document.getElementById('circles');
    for (let i = 0; i < 10; i++) {
        const circle = document.createElement('div');
        circle.className = 'circle';
        const size = Math.random() * 100 + 50;
        circle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(circle);
    }
}
