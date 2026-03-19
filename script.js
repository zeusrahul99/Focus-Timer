// Slides Navigation
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Get all navigation buttons
const prevButtons = document.querySelectorAll('.prev-btn');
const nextButtons = document.querySelectorAll('.next-btn');
const launchAppBtn = document.getElementById('launchAppBtn');

// Initialize
function initSlides() {
    showSlide(currentSlide);
    attachEventListeners();
}

// Show specific slide
function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    if (n >= totalSlides) currentSlide = totalSlides - 1;
    if (n < 0) currentSlide = 0;
    slides[currentSlide].classList.add('active');
}

// Next slide
function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

// Previous slide
function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

// Attach event listeners
function attachEventListeners() {
    nextButtons.forEach(btn => {
        btn.addEventListener('click', nextSlide);
    });
    
    prevButtons.forEach(btn => {
        btn.addEventListener('click', prevSlide);
    });
    
    if (launchAppBtn) {
        launchAppBtn.addEventListener('click', () => {
            document.getElementById('slidesContainer').style.display = 'none';
            document.getElementById('loginPage').style.display = 'flex';
        });
    }
    
    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (email && password) {
                // Store user info in localStorage
                localStorage.setItem('user', JSON.stringify({
                    email: email,
                    loginTime: new Date().toLocaleString()
                }));
                
                // Navigate to dashboard
                document.getElementById('loginPage').style.display = 'none';
                document.getElementById('dashboardPage').style.display = 'flex';
                displayUserInfo();
                initDashboardTimer();
            }
        });
    }
    
    // Google Sign-in button
    const googleSignInBtn = document.getElementById('googleSignInBtn');
    if (googleSignInBtn) {
        googleSignInBtn.addEventListener('click', () => {
            // Simulate Google sign-in
            localStorage.setItem('user', JSON.stringify({
                email: 'user@gmail.com',
                provider: 'Google',
                loginTime: new Date().toLocaleString()
            }));
            
            // Navigate to dashboard
            document.getElementById('loginPage').style.display = 'none';
            document.getElementById('dashboardPage').style.display = 'flex';
            displayUserInfo();
            initDashboardTimer();
        });
    }
    
    // Dashboard actions
    const goToTasksBtn = document.getElementById('goToTasksBtn');
    const goToFullAppBtn = document.getElementById('goToFullAppBtn');
    
    if (goToTasksBtn) {
        goToTasksBtn.addEventListener('click', () => {
            document.getElementById('dashboardPage').style.display = 'none';
            document.getElementById('appPage').style.display = 'flex';
        });
    }
    
    if (goToFullAppBtn) {
        goToFullAppBtn.addEventListener('click', () => {
            document.getElementById('dashboardPage').style.display = 'none';
            document.getElementById('appPage').style.display = 'flex';
        });
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (document.getElementById('slidesContainer').style.display !== 'none') {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    }
});

// User Management
function displayUserInfo() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        const nameOnly = user.email.split('@')[0];
        const displayName = nameOnly.charAt(0).toUpperCase() + nameOnly.slice(1);
        
        // Update dashboard
        if (document.getElementById('dashboardUserEmail')) {
            document.getElementById('dashboardUserEmail').textContent = user.email;
        }
        if (document.getElementById('userName')) {
            document.getElementById('userName').textContent = displayName;
        }
        
        // Update sidebar
        if (document.getElementById('sidebarUserName')) {
            document.getElementById('sidebarUserName').textContent = displayName;
        }
        
        // Update profile modal
        if (document.getElementById('profileModalName')) {
            document.getElementById('profileModalName').textContent = displayName;
        }
        if (document.getElementById('profileModalEmail')) {
            document.getElementById('profileModalEmail').textContent = user.email;
        }
        if (document.getElementById('loginTimeDisplay')) {
            document.getElementById('loginTimeDisplay').textContent = user.loginTime || new Date().toLocaleString();
        }
        
        // Update app page
        if (document.getElementById('userEmail')) {
            document.getElementById('userEmail').textContent = `Welcome, ${user.email}`;
        }
        
        // Initialize profile modal handlers
        initProfileModal();
    }
}

function handleLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    const dashboardLogoutBtn = document.getElementById('dashboardLogoutBtn');
    
    const logoutHandler = () => {
        localStorage.removeItem('user');
        document.getElementById('dashboardPage').style.display = 'none';
        document.getElementById('appPage').style.display = 'none';
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('slidesContainer').style.display = 'flex';
        currentSlide = 0;
        showSlide(currentSlide);
    };
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutHandler);
    }
    
    if (dashboardLogoutBtn) {
        dashboardLogoutBtn.addEventListener('click', logoutHandler);
    }
}

// Dashboard Timer
let dashTimerInterval = null;
let dashTimerRunning = false;
let dashTimeRemaining = 25 * 60;
let dashWorkTime = 25;
let dashBreakTime = 5;
let dashIsWorkSession = true;

function initDashboardTimer() {
    const dashWorkInput = document.getElementById('dashWorkTime');
    const dashBreakInput = document.getElementById('dashBreakTime');
    const dashStartBtn = document.getElementById('dashStartBtn');
    const dashPauseBtn = document.getElementById('dashPauseBtn');
    const dashResetBtn = document.getElementById('dashResetBtn');
    
    dashWorkTime = parseInt(dashWorkInput.value) || 25;
    dashBreakTime = parseInt(dashBreakInput.value) || 5;
    dashTimeRemaining = dashWorkTime * 60;
    
    if (dashStartBtn) {
        dashStartBtn.addEventListener('click', startDashTimer);
    }
    if (dashPauseBtn) {
        dashPauseBtn.addEventListener('click', pauseDashTimer);
    }
    if (dashResetBtn) {
        dashResetBtn.addEventListener('click', resetDashTimer);
    }
    
    updateDashTimerDisplay();
}

function startDashTimer() {
    if (dashTimerRunning) return;
    
    dashTimerRunning = true;
    dashTimerInterval = setInterval(() => {
        if (dashTimeRemaining > 0) {
            dashTimeRemaining--;
            updateDashTimerDisplay();
        } else {
            clearInterval(dashTimerInterval);
            dashTimerRunning = false;
            playTimerSound();
            switchDashSession();
        }
    }, 1000);
}

function pauseDashTimer() {
    if (dashTimerInterval) {
        clearInterval(dashTimerInterval);
        dashTimerRunning = false;
    }
}

function resetDashTimer() {
    pauseDashTimer();
    dashIsWorkSession = true;
    dashTimeRemaining = dashWorkTime * 60;
    updateDashTimerDisplay();
}

function switchDashSession() {
    // Save work session when switching from work to break
    if (dashIsWorkSession) {
        saveTimerSession(dashWorkTime);
    }
    
    dashIsWorkSession = !dashIsWorkSession;
    dashTimeRemaining = (dashIsWorkSession ? dashWorkTime : dashBreakTime) * 60;
    updateDashTimerDisplay();
    
    if (dashIsWorkSession) {
        document.getElementById('dashStartBtn').click();
    }
}

// Save timer session to localStorage
function saveTimerSession(focusMinutes) {
    const timerSessions = JSON.parse(localStorage.getItem('timerSessions')) || [];
    const today = new Date().toLocaleDateString();
    
    const sessionData = {
        date: today,
        focusMinutes: focusMinutes,
        timestamp: new Date().toISOString()
    };
    
    timerSessions.push(sessionData);
    localStorage.setItem('timerSessions', JSON.stringify(timerSessions));
}

function updateDashTimerDisplay() {
    const minutes = Math.floor(dashTimeRemaining / 60);
    const seconds = dashTimeRemaining % 60;
    
    if (document.getElementById('timerMinutes')) {
        document.getElementById('timerMinutes').textContent = minutes.toString().padStart(2, '0');
    }
    if (document.getElementById('timerSeconds')) {
        document.getElementById('timerSeconds').textContent = seconds.toString().padStart(2, '0');
    }
    if (document.getElementById('sessionStatusText')) {
        document.getElementById('sessionStatusText').textContent = dashIsWorkSession ? 'Work Session' : 'Break Time';
    }
}

function playTimerSound() {
    const audio = new Audio('https://www.soundjay.com/buttons/beep-07.wav');
    audio.play().catch(e => console.log('Sound play failed:', e));
}

// Profile Modal Functions
function initProfileModal() {
    const profileBtn = document.getElementById('profileBtn');
    const closeBtn = document.getElementById('closeProfileBtn');
    const profileModal = document.getElementById('profileModal');
    
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            profileModal.style.display = 'flex';
            initializeCharts();
            updateProfileStats();
            initCalendar();
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            profileModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    if (profileModal) {
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) {
                profileModal.style.display = 'none';
            }
        });
    }
}

function updateProfileStats() {
    // Sample data - in a real app, this would come from a database
    const monthlyStats = {
        sessions: 45,
        focusHours: 18.75,
        avgSessionLength: 25,
        currentStreak: 7
    };
    
    const weeklyActivity = [5, 7, 6, 8, 7, 6, 6]; // Mon-Sun
    const sessionBreakdown = [65, 35]; // Work %, Break %
    
    if (document.getElementById('monthlySessionsNum')) {
        document.getElementById('monthlySessionsNum').textContent = monthlyStats.sessions;
    }
    if (document.getElementById('monthlyFocusNum')) {
        document.getElementById('monthlyFocusNum').textContent = monthlyStats.focusHours + ' hrs';
    }
    if (document.getElementById('avgSessionNum')) {
        document.getElementById('avgSessionNum').textContent = monthlyStats.avgSessionLength + ' min';
    }
    if (document.getElementById('streakNum')) {
        document.getElementById('streakNum').textContent = monthlyStats.currentStreak + ' days';
    }

    // Update Today's Performance Stats
    updateTodayStats();
}

// Calculate and update today's statistics
function updateTodayStats(selectedDate = null) {
    const dateToCheck = selectedDate || new Date().toLocaleDateString();
    
    // Get tasks for selected date
    const datesTasks = tasks.filter(task => task.createdAt === dateToCheck);
    const completedTasks = datesTasks.filter(task => task.completed).length;
    const activeTasks = datesTasks.filter(task => !task.completed).length;
    
    // Get focus time for selected date (from timer sessions stored in localStorage)
    const timerSessions = JSON.parse(localStorage.getItem('timerSessions')) || [];
    const datesSessions = timerSessions.filter(session => session.date === dateToCheck);
    const focusTime = datesSessions.reduce((total, session) => total + session.focusMinutes, 0);
    const sessionsCount = datesSessions.length;
    
    // Update UI
    if (document.getElementById('todayFocusTime')) {
        document.getElementById('todayFocusTime').textContent = focusTime > 0 ? focusTime + ' min' : '0 min';
    }
    if (document.getElementById('todayTasksCompleted')) {
        document.getElementById('todayTasksCompleted').textContent = completedTasks;
    }
    if (document.getElementById('todayActiveTasks')) {
        document.getElementById('todayActiveTasks').textContent = activeTasks;
    }
    if (document.getElementById('todaySessionsCount')) {
        document.getElementById('todaySessionsCount').textContent = sessionsCount;
    }

    // Update date display
    if (selectedDate) {
        const dateObj = new Date(selectedDate);
        const displayDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        if (document.getElementById('selectedDateDisplay')) {
            document.getElementById('selectedDateDisplay').textContent = displayDate + "'s";
        }
        if (document.getElementById('selectedDateFormatted')) {
            document.getElementById('selectedDateFormatted').textContent = displayDate;
        }
    } else {
        if (document.getElementById('selectedDateDisplay')) {
            document.getElementById('selectedDateDisplay').textContent = "Today's";
        }
        if (document.getElementById('selectedDateFormatted')) {
            document.getElementById('selectedDateFormatted').textContent = "Today";
        }
    }

    // Display tasks for selected date
    displayTasksForDate(dateToCheck);
}

// Display tasks for a specific date in profile modal
function displayTasksForDate(dateToCheck) {
    const datesTasks = tasks.filter(task => task.createdAt === dateToCheck);
    const tasksList = document.getElementById('selectedDateTasksList');
    
    if (!tasksList) return;
    
    tasksList.innerHTML = '';
    
    if (datesTasks.length === 0) {
        tasksList.innerHTML = '<div class="empty-state-small">No tasks for this date</div>';
        return;
    }
    
    // Sort tasks by completion status (incomplete first) and then by due date
    datesTasks.sort((a, b) => {
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        // If both have due dates, sort by due date
        if (a.dueDate && b.dueDate) {
            return new Date(a.dueDate) - new Date(b.dueDate);
        }
        return 0;
    });
    
    datesTasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'date-task-item' + (task.completed ? ' completed' : '');
        
        const dueDateDisplay = task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: '2-digit'
        }) : 'No date';
        
        const priorityColor = task.priority === 'low' ? 'low' : task.priority === 'high' ? 'high' : '';
        
        taskElement.innerHTML = `
            <input type="checkbox" class="date-task-checkbox" ${task.completed ? 'checked' : ''} disabled>
            <div class="date-task-content">
                <p class="date-task-name${task.completed ? ' completed' : ''}">${task.name}</p>
                <div class="date-task-details">
                    <div class="date-task-detail">
                        <span class="date-task-detail-label">Due:</span>
                        <span class="date-task-detail-value date-task-duedate">${dueDateDisplay}</span>
                    </div>
                    <div class="date-task-detail">
                        <span class="date-task-detail-label">Category:</span>
                        <span class="date-task-detail-value date-task-category">${task.category}</span>
                    </div>
                    <div class="date-task-detail">
                        <span class="date-task-detail-label">Priority:</span>
                        <span class="date-task-detail-value date-task-priority ${priorityColor}">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                    </div>
                    <div class="date-task-detail">
                        <span class="date-task-detail-label">Status:</span>
                        <span class="date-task-detail-value">${task.completed ? '✓ Completed' : '⏳ Pending'}</span>
                    </div>
                </div>
            </div>
        `;
        
        tasksList.appendChild(taskElement);
    });
}

// Calendar functionality
let selectedCalendarDate = new Date().toLocaleDateString();
const currentYear = new Date().getFullYear();

function initCalendar() {
    renderCalendar();
}

function renderCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    // Get data map for all dates
    const timerSessions = JSON.parse(localStorage.getItem('timerSessions')) || [];
    const datesWithData = new Set();
    
    timerSessions.forEach(session => {
        if (session.date) {
            datesWithData.add(session.date);
        }
    });
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    
    const today = new Date();
    const todayString = today.toLocaleDateString();
    
    // Generate all 12 months
    for (let month = 0; month < 12; month++) {
        // Create month container
        const monthContainer = document.createElement('div');
        monthContainer.className = 'calendar-month-container';
        
        // Month title
        const monthTitle = document.createElement('h4');
        monthTitle.className = 'calendar-month-title';
        monthTitle.textContent = monthNames[month];
        monthContainer.appendChild(monthTitle);
        
        // Calendar grid for this month
        const monthGrid = document.createElement('div');
        monthGrid.className = 'calendar-grid';
        
        // Add weekday headers
        const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        weekdays.forEach(day => {
            const header = document.createElement('div');
            header.className = 'calendar-weekday';
            header.textContent = day;
            monthGrid.appendChild(header);
        });
        
        // Get month info
        const firstDay = new Date(currentYear, month, 1).getDay();
        const daysInMonth = new Date(currentYear, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(currentYear, month, 0).getDate();
        
        // Add previous month's days (grayed out)
        for (let i = firstDay - 1; i >= 0; i--) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day other-month';
            dayElement.textContent = daysInPrevMonth - i;
            monthGrid.appendChild(dayElement);
        }
        
        // Add current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            
            const currentDateString = new Date(currentYear, month, day).toLocaleDateString();
            
            // Mark today
            if (currentDateString === todayString) {
                dayElement.classList.add('today');
            }
            
            // Mark selected date
            if (currentDateString === selectedCalendarDate) {
                dayElement.classList.add('selected');
            }
            
            // Mark dates with data
            if (datesWithData.has(currentDateString)) {
                dayElement.classList.add('has-data');
            }
            
            // Add click event
            dayElement.addEventListener('click', () => {
                // Remove selected from all days
                document.querySelectorAll('.calendar-day.selected').forEach(el => {
                    el.classList.remove('selected');
                });
                
                // Add selected to clicked day
                dayElement.classList.add('selected');
                selectedCalendarDate = currentDateString;
                updateTodayStats(currentDateString);
            });
            
            monthGrid.appendChild(dayElement);
        }
        
        // Add next month's days (grayed out)
        const totalCells = monthGrid.children.length - 7; // Subtract weekday headers
        const remainingCells = 42 - totalCells; // 6 rows * 7 days
        
        for (let day = 1; day <= remainingCells; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day other-month';
            dayElement.textContent = day;
            monthGrid.appendChild(dayElement);
        }
        
        monthContainer.appendChild(monthGrid);
        calendarGrid.appendChild(monthContainer);
    }
}

function initializeCharts() {
    // Pie Chart for Session Breakdown
    const pieCtx = document.getElementById('sessionPieChart');
    if (pieCtx && !window.pieChartInstance) {
        window.pieChartInstance = new Chart(pieCtx, {
            type: 'doughnut',
            data: {
                labels: ['Work Sessions', 'Breaks'],
                datasets: [{
                    data: [65, 35],
                    backgroundColor: ['#667eea', '#f39c12'],
                    borderColor: ['#667eea', '#f39c12'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Bar Chart for Weekly Activity
    const barCtx = document.getElementById('activityBarChart');
    if (barCtx && !window.barChartInstance) {
        window.barChartInstance = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Sessions',
                    data: [5, 7, 6, 8, 7, 6, 6],
                    backgroundColor: '#667eea',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

/* ========================
   Task Management Functions
========================= */

// Store tasks in localStorage
let tasks = JSON.parse(localStorage.getItem('userTasks')) || [];

// Initialize task management
function initTaskManagement() {
    const createTaskBtn = document.getElementById('createTaskBtn');
    const closeTaskModal = document.getElementById('closeTaskModal');
    const cancelTaskBtn = document.getElementById('cancelTaskBtn');
    const createTaskForm = document.getElementById('createTaskForm');
    const createTaskModal = document.getElementById('createTaskModal');

    // Open task modal
    createTaskBtn.addEventListener('click', () => {
        createTaskModal.style.display = 'flex';
    });

    // Close task modal
    closeTaskModal.addEventListener('click', () => {
        createTaskModal.style.display = 'none';
        createTaskForm.reset();
    });

    cancelTaskBtn.addEventListener('click', () => {
        createTaskModal.style.display = 'none';
        createTaskForm.reset();
    });

    // Close modal when clicking outside
    createTaskModal.addEventListener('click', (e) => {
        if (e.target === createTaskModal) {
            createTaskModal.style.display = 'none';
            createTaskForm.reset();
        }
    });

    // Create task form submission
    createTaskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newTask = {
            id: Date.now(),
            name: document.getElementById('taskName').value,
            description: document.getElementById('taskDescription').value,
            category: document.getElementById('taskCategory').value,
            priority: document.getElementById('taskPriority').value,
            dueDate: document.getElementById('taskDueDate').value,
            completed: false,
            createdAt: new Date().toLocaleDateString()
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();
        createTaskForm.reset();
        createTaskModal.style.display = 'none';
    });
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('userTasks', JSON.stringify(tasks));
}

// Render tasks in the task list
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="empty-state"><p>No tasks yet. Create one to get started!</p></div>';
        updateTaskCounters();
        return;
    }

    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        
        const dueDateDisplay = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';
        
        taskItem.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-task-id="${task.id}">
            <div class="task-content">
                <p class="task-name">${task.name}</p>
                <div class="task-meta">
                    <span class="task-category">${task.category}</span>
                    <span class="task-priority ${task.priority}">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                    <span class="task-due-date">${dueDateDisplay}</span>
                </div>
            </div>
            <button class="task-delete-btn" data-task-id="${task.id}">Delete</button>
        `;

        taskList.appendChild(taskItem);

        // Toggle task completion
        const checkbox = taskItem.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            toggleTaskCompletion(task.id);
        });

        // Delete task
        const deleteBtn = taskItem.querySelector('.task-delete-btn');
        deleteBtn.addEventListener('click', () => {
            deleteTask(task.id);
        });
    });

    // Update task counters on dashboard
    updateTaskCounters();
}

// Update task counters on dashboard
function updateTaskCounters() {
    const today = new Date().toLocaleDateString();
    const todaysTasks = tasks.filter(task => task.createdAt === today);
    const completedTodayCount = todaysTasks.filter(task => task.completed).length;
    
    if (document.getElementById('tasksCompletedCount')) {
        document.getElementById('tasksCompletedCount').textContent = completedTodayCount;
    }
}

// Toggle task completion status
function toggleTaskCompletion(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Delete task
function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasks();
    renderTasks();
}

// Initialize slides on page load
document.addEventListener('DOMContentLoaded', () => {
    initSlides();
    displayUserInfo();
    handleLogout();
    initTaskManagement();
    renderTasks();
    initProfileModal();
});