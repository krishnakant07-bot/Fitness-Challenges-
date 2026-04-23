// script.js - FULLY WORKING Frontend with all features

// ==================== CHALLENGES DATA ====================
const challengesData = {
    fullbody: {
        name: 'Full Body Challenge',
        duration: '21 days',
        difficulty: 'Hard',
        weeks: 3,
        caloriesPerExercise: 50,
        workouts: [
            { day: 1, exercises: ['Jumping Jacks - 30 reps x 2 sets', 'Push-ups - 15 reps x 3 sets', 'Squats - 20 reps x 3 sets'] },
            { day: 2, exercises: ['Running - 20 minutes', 'Lunges - 15 reps x 3 sets', 'Plank - 60 seconds'] },
            { day: 3, exercises: ['Burpees - 10 reps x 3 sets', 'Mountain Climbers - 30 seconds x 3 sets', 'Rest Day - Light Stretching'] },
            { day: 4, exercises: ['Jumping Jacks - 40 reps x 2 sets', 'Push-ups - 20 reps x 3 sets', 'Squats - 25 reps x 3 sets'] },
            { day: 5, exercises: ['Running - 25 minutes', 'Lunges - 20 reps x 3 sets', 'Plank - 90 seconds'] },
            { day: 6, exercises: ['Burpees - 15 reps x 3 sets', 'Mountain Climbers - 45 seconds x 3 sets', 'Rest Day - Yoga'] },
            { day: 7, exercises: ['Full Body HIIT - 30 minutes', 'Stretching - 10 minutes', 'Core Workout - 15 minutes'] }
        ]
    },
    abs: {
        name: '6-Pack Abs Challenge',
        duration: '30 days',
        difficulty: 'Medium',
        weeks: 4,
        caloriesPerExercise: 40,
        workouts: [
            { day: 1, exercises: ['Crunches - 20 reps x 3 sets', 'Leg Raises - 15 reps x 3 sets', 'Russian Twists - 20 reps x 3 sets'] },
            { day: 2, exercises: ['Plank - 60 seconds x 3 sets', 'Bicycle Crunches - 20 reps x 3 sets', 'Heel Touches - 20 reps x 3 sets'] },
            { day: 3, exercises: ['Flutter Kicks - 30 seconds x 3 sets', 'Reverse Crunches - 15 reps x 3 sets', 'Rest Day'] },
            { day: 4, exercises: ['Crunches - 25 reps x 3 sets', 'Leg Raises - 20 reps x 3 sets', 'Russian Twists - 25 reps x 3 sets'] },
            { day: 5, exercises: ['Plank - 90 seconds x 3 sets', 'Bicycle Crunches - 25 reps x 3 sets', 'Heel Touches - 25 reps x 3 sets'] },
            { day: 6, exercises: ['Flutter Kicks - 45 seconds x 3 sets', 'Reverse Crunches - 20 reps x 3 sets', 'Rest Day'] },
            { day: 7, exercises: ['Abs Blaster - 20 minutes', 'Stretching - 10 minutes', 'Side Planks - 45 seconds each side'] }
        ]
    },
    weightloss: {
        name: 'Weight Loss Journey',
        duration: '56 days',
        difficulty: 'Easy',
        weeks: 8,
        caloriesPerExercise: 60,
        workouts: [
            { day: 1, exercises: ['Walking - 30 minutes', 'Jumping Jacks - 50 reps x 2 sets', 'High Knees - 30 seconds x 3 sets'] },
            { day: 2, exercises: ['Cycling - 20 minutes', 'Burpees - 10 reps x 3 sets', 'Mountain Climbers - 30 seconds x 3 sets'] },
            { day: 3, exercises: ['Walking - 45 minutes', 'Rest Day - Active Recovery', 'Light Stretching'] },
            { day: 4, exercises: ['Walking - 30 minutes', 'Jumping Jacks - 60 reps x 2 sets', 'High Knees - 45 seconds x 3 sets'] },
            { day: 5, exercises: ['Cycling - 30 minutes', 'Burpees - 15 reps x 3 sets', 'Mountain Climbers - 45 seconds x 3 sets'] },
            { day: 6, exercises: ['Walking - 60 minutes', 'Rest Day', 'Meditation'] },
            { day: 7, exercises: ['Cardio Blast - 30 minutes', 'Stretching - 15 minutes', 'Dance Workout - 20 minutes'] }
        ]
    }
};

// ==================== AUTHENTICATION ====================
function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
        return true;
    }
    alert('Invalid email or password!');
    return false;
}

function signup(name, email, password, confirmPassword) {
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('User already exists! Please login.');
        return false;
    }
    
    const newUser = { 
        name, 
        email, 
        password,
        totalCalories: 0,
        totalDays: 0,
        challengesCompleted: 0,
        completedWorkouts: [],
        joinedDate: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    alert('Account created successfully!');
    window.location.href = 'dashboard.html';
    return true;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser && !window.location.pathname.includes('index.html')) {
        window.location.href = 'index.html';
        return null;
    }
    return currentUser;
}

// ==================== DASHBOARD FUNCTIONS ====================
function loadDashboard() {
    const currentUser = checkAuth();
    if (!currentUser) return;
    
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('totalDays').textContent = currentUser.totalDays || 0;
    document.getElementById('totalCalories').textContent = currentUser.totalCalories || 0;
    document.getElementById('challengesCompleted').textContent = currentUser.challengesCompleted || 0;
    
    // Load active challenge
    const activeChallenge = JSON.parse(localStorage.getItem('currentChallenge'));
    const activeCard = document.getElementById('activeChallengeCard');
    
    if (activeChallenge && activeChallenge.completedDays) {
        const totalExercises = activeChallenge.workouts.reduce((sum, day) => sum + day.exercises.length, 0);
        const completedCount = activeChallenge.completedExercises?.length || 0;
        const progress = (completedCount / totalExercises) * 100;
        
        activeCard.innerHTML = `
            <div class="challenge-card">
                <div class="progress-header">
                    <h3>${activeChallenge.name}</h3>
                    <span>Day ${activeChallenge.currentDay || 1}/${activeChallenge.workouts.length}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <p>${completedCount} of ${totalExercises} exercises completed</p>
                <button class="continue-btn" onclick="location.href='challenge-workout.html'">
                    Continue Workout <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;
    } else {
        activeCard.innerHTML = `
            <div class="challenge-card">
                <p style="color: #999;">No active challenge. Start one now!</p>
                <button class="continue-btn" onclick="location.href='challenges.html'">
                    Browse Challenges <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;
    }
}

// ==================== CHALLENGE FUNCTIONS ====================
function startChallenge(challengeType) {
    const challenge = challengesData[challengeType];
    if (challenge) {
        localStorage.setItem('currentChallenge', JSON.stringify({
            type: challengeType,
            name: challenge.name,
            workouts: challenge.workouts,
            currentDay: 1,
            completedDays: [],
            completedExercises: []
        }));
        window.location.href = 'challenge-workout.html';
    }
}

// ==================== WORKOUT FUNCTIONS ====================
let currentChallengeData = null;

function loadWorkoutPage() {
    currentChallengeData = JSON.parse(localStorage.getItem('currentChallenge'));
    if (!currentChallengeData) {
        window.location.href = 'challenges.html';
        return;
    }
    
    document.getElementById('challengeTitle').textContent = currentChallengeData.name;
    loadExercisesForDay();
}

function goBack() {
    window.location.href = 'dashboard.html';
}

function loadExercisesForDay() {
    const workoutsList = document.getElementById('workoutsList');
    if (!workoutsList) return;
    
    const currentDayWorkout = currentChallengeData.workouts[currentChallengeData.currentDay - 1];
    if (!currentDayWorkout) return;
    
    workoutsList.innerHTML = '';
    
    currentDayWorkout.exercises.forEach((exercise, index) => {
        const exerciseKey = `${currentChallengeData.currentDay}-${index}`;
        const completed = currentChallengeData.completedExercises?.includes(exerciseKey);
        
        const workoutDiv = document.createElement('div');
        workoutDiv.className = `workout-item ${completed ? 'completed' : ''}`;
        workoutDiv.innerHTML = `
            <div class="workout-info">
                <h4>${exercise}</h4>
                <p>Complete to earn 50 calories 🔥</p>
            </div>
            <button class="complete-workout-btn ${completed ? 'completed' : ''}" 
                    onclick="completeExercise(${currentChallengeData.currentDay}, ${index})"
                    ${completed ? 'disabled' : ''}>
                ${completed ? '✓ Completed' : 'Complete ✓'}
            </button>
        `;
        workoutsList.appendChild(workoutDiv);
    });
    
    const totalExercisesInDay = currentDayWorkout.exercises.length;
    const completedCount = currentChallengeData.completedExercises?.filter(key => 
        key.startsWith(currentChallengeData.currentDay + '-')
    ).length || 0;
    
    const progress = (completedCount / totalExercisesInDay) * 100;
    const weekProgressFill = document.getElementById('weekProgress');
    if (weekProgressFill) {
        weekProgressFill.style.width = `${progress}%`;
    }
    
    const dayCountSpan = document.getElementById('dayCount');
    if (dayCountSpan) {
        dayCountSpan.textContent = `Day ${currentChallengeData.currentDay} of ${currentChallengeData.workouts.length}`;
    }
    
    // Update quote
    const quotes = [
        "The only bad workout is the one that didn't happen.",
        "Your body can stand almost anything. It's your mind that you have to convince.",
        "Don't wish for it. Work for it.",
        "The pain you feel today will be the strength you feel tomorrow.",
        "Success starts with self-discipline."
    ];
    const quoteText = document.getElementById('quoteText');
    if (quoteText) {
        quoteText.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    }
}

function completeExercise(day, exerciseIndex) {
    if (!currentChallengeData.completedExercises) {
        currentChallengeData.completedExercises = [];
    }
    
    const exerciseKey = `${day}-${exerciseIndex}`;
    if (!currentChallengeData.completedExercises.includes(exerciseKey)) {
        currentChallengeData.completedExercises.push(exerciseKey);
        
        // Update user stats
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            currentUser.totalCalories = (currentUser.totalCalories || 0) + 50;
            currentUser.totalDays = Math.floor((currentUser.totalCalories || 0) / 200);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            // Update in users array
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const userIndex = users.findIndex(u => u.email === currentUser.email);
            if (userIndex !== -1) {
                users[userIndex] = currentUser;
                localStorage.setItem('users', JSON.stringify(users));
            }
        }
        
        localStorage.setItem('currentChallenge', JSON.stringify(currentChallengeData));
        loadExercisesForDay();
        
        // Check if all exercises for today are completed
        const currentDayWorkout = currentChallengeData.workouts[day - 1];
        const allCompleted = currentDayWorkout.exercises.every((_, idx) => 
            currentChallengeData.completedExercises.includes(`${day}-${idx}`)
        );
        
        if (allCompleted && day < currentChallengeData.workouts.length) {
            setTimeout(() => {
                if (confirm(`🎉 Great job! Day ${day} completed! Move to Day ${day + 1}?`)) {
                    currentChallengeData.currentDay = day + 1;
                    localStorage.setItem('currentChallenge', JSON.stringify(currentChallengeData));
                    loadExercisesForDay();
                }
            }, 500);
        } else if (allCompleted && day === currentChallengeData.workouts.length) {
            setTimeout(() => {
                alert(`🏆 CONGRATULATIONS! You've completed the ${currentChallengeData.name}! 🏆\n\nYou earned 500 bonus calories!`);
                
                // Update challenges completed count
                const currentUser = JSON.parse(localStorage.getItem('currentUser'));
                if (currentUser) {
                    currentUser.challengesCompleted = (currentUser.challengesCompleted || 0) + 1;
                    currentUser.totalCalories = (currentUser.totalCalories || 0) + 500;
                    localStorage.setItem('currentUser', JSON.stringify(currentUser));
                    
                    const users = JSON.parse(localStorage.getItem('users') || '[]');
                    const userIndex = users.findIndex(u => u.email === currentUser.email);
                    if (userIndex !== -1) {
                        users[userIndex] = currentUser;
                        localStorage.setItem('users', JSON.stringify(users));
                    }
                }
                
                localStorage.removeItem('currentChallenge');
                window.location.href = 'dashboard.html';
            }, 500);
        }
    }
}

// ==================== MODAL FUNCTIONS ====================
function showProgress() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    const modal = document.getElementById('progressModal');
    const details = document.getElementById('progressDetails');
    details.innerHTML = `
        <div class="progress-stats">
            <p><strong>🔥 Total Calories Burned:</strong> ${currentUser.totalCalories || 0}</p>
            <p><strong>📅 Days Active:</strong> ${currentUser.totalDays || 0}</p>
            <p><strong>🏆 Challenges Completed:</strong> ${currentUser.challengesCompleted || 0}</p>
            <p><strong>📅 Member Since:</strong> ${new Date(currentUser.joinedDate).toLocaleDateString()}</p>
            <hr>
            <h3>Workout Milestones</h3>
            <p>Keep pushing! Every workout brings you closer to your goals.</p>
        </div>
    `;
    modal.style.display = 'block';
}

function showProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    const modal = document.getElementById('profileModal');
    const details = document.getElementById('profileDetails');
    details.innerHTML = `
        <div class="profile-info">
            <p><strong>👤 Name:</strong> ${currentUser.name}</p>
            <p><strong>📧 Email:</strong> ${currentUser.email}</p>
            <p><strong>🔥 Total Calories:</strong> ${currentUser.totalCalories || 0}</p>
            <p><strong>🏆 Challenges Won:</strong> ${currentUser.challengesCompleted || 0}</p>
            <button onclick="logout()" class="main-btn" style="margin-top: 20px;">Logout</button>
        </div>
    `;
    modal.style.display = 'block';
}

// ==================== PAGE INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    
    // Login/Signup page
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        window.switchTab = function(tab) {
            const tabs = document.querySelectorAll('.tab-btn');
            const forms = document.querySelectorAll('.auth-form');
            tabs.forEach(t => t.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));
            if (tab === 'login') {
                tabs[0]?.classList.add('active');
                document.getElementById('loginForm')?.classList.add('active');
            } else {
                tabs[1]?.classList.add('active');
                document.getElementById('signupForm')?.classList.add('active');
            }
        };
        
        document.getElementById('loginForm')?.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            login(email, password);
        });
        
        document.getElementById('signupForm')?.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            signup(name, email, password, confirmPassword);
        });
    }
    
    // Dashboard page
    else if (path.includes('dashboard.html')) {
        checkAuth();
        loadDashboard();
        
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
        document.getElementById('progressLink')?.addEventListener('click', (e) => {
            e.preventDefault();
            showProgress();
        });
        document.getElementById('profileLink')?.addEventListener('click', (e) => {
            e.preventDefault();
            showProfile();
        });
        document.getElementById('viewProgressCard')?.addEventListener('click', showProgress);
        
        // Close modals
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                document.getElementById('progressModal').style.display = 'none';
                document.getElementById('profileModal').style.display = 'none';
            });
        });
    }
    
    // Challenges page
    else if (path.includes('challenges.html')) {
        checkAuth();
        window.startChallenge = startChallenge;
        
        document.getElementById('logoutBtn2')?.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
        document.getElementById('progressLink2')?.addEventListener('click', (e) => {
            e.preventDefault();
            showProgress();
        });
        document.getElementById('profileLink2')?.addEventListener('click', (e) => {
            e.preventDefault();
            showProfile();
        });
    }
    
    // Workout page
    else if (path.includes('challenge-workout.html')) {
        loadWorkoutPage();
        window.completeExercise = completeExercise;
        window.goBack = goBack;
    }
});