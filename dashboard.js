// Check authentication on page load
const currentStudent = checkAuth();

// Load student data
document.addEventListener('DOMContentLoaded', function() {
    loadStudentData();
    loadOverviewSection();
    setupEventListeners();
});

function loadStudentData() {
    // Update profile in navbar
    document.getElementById('profileName').textContent = currentStudent.name;
    document.getElementById('profileImage').src = currentStudent.profileImage;
    document.getElementById('welcomeName').textContent = currentStudent.name.split(' ')[0];
    
    // Update notification badge
    const unreadCount = currentStudent.notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notificationBadge');
    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.classList.remove('hidden');
    }
}

function setupEventListeners() {
    // Profile dropdown toggle
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    
    profileBtn.addEventListener('click', () => {
        profileDropdown.classList.toggle('hidden');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.add('hidden');
        }
    });
    
    // Notification button
    document.getElementById('notificationBtn').addEventListener('click', openNotificationModal);
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(`${sectionName}-section`);
    section.classList.remove('hidden');
    
    // Add active class to clicked nav link
    const navLink = document.querySelector(`[data-section="${sectionName}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }
    
    // Load section content
    switch(sectionName) {
        case 'overview':
            loadOverviewSection();
            break;
        case 'results':
            loadResultsSection();
            break;
        case 'courses':
            loadCoursesSection();
            break;
        case 'schedule':
            loadScheduleSection();
            break;
        case 'attendance':
            loadAttendanceSection();
            break;
        case 'profile':
            loadProfileSection();
            break;
    }
}

function loadOverviewSection() {
    // Update quick stats
    document.getElementById('overviewGPA').textContent = currentStudent.gpa;
    document.getElementById('overviewLevel').textContent = currentStudent.level;
    document.getElementById('overviewCourses').textContent = currentStudent.courses.length;
    
    // Load recent notifications (top 3)
    const recentNotifications = document.getElementById('recentNotifications');
    const notifications = currentStudent.notifications.slice(0, 3);
    
    if (notifications.length === 0) {
        recentNotifications.innerHTML = '<p class="text-gray-500 text-sm">No recent notifications</p>';
    } else {
        recentNotifications.innerHTML = notifications.map(notif => `
            <div class="p-3 ${notif.read ? 'bg-gray-50' : 'bg-blue-50'} rounded-lg border ${notif.read ? 'border-gray-200' : 'border-blue-200'}">
                <p class="font-semibold text-gray-800 text-sm">${notif.title}</p>
                <p class="text-gray-600 text-xs mt-1">${notif.message}</p>
                <p class="text-gray-400 text-xs mt-1">${notif.date}</p>
            </div>
        `).join('');
    }
    
    // Load today's schedule
    const todaySchedule = document.getElementById('todaySchedule');
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const todayClasses = currentStudent.schedule.filter(s => s.day === today);
    
    if (todayClasses.length === 0) {
        todaySchedule.innerHTML = '<p class="text-gray-500 text-sm">No classes scheduled for today</p>';
    } else {
        todaySchedule.innerHTML = todayClasses.map(cls => `
            <div class="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                <p class="font-semibold text-gray-800">${cls.course}</p>
                <p class="text-gray-600 text-sm">${cls.time}</p>
                <div class="flex justify-between items-center mt-2">
                    <span class="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">${cls.type}</span>
                    <span class="text-xs text-gray-600">${cls.venue}</span>
                </div>
            </div>
        `).join('');
    }
}

function loadResultsSection() {
    const section = document.getElementById('results-section');
    
    let html = `
        <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Academic Results</h2>
            
            <!-- GPA Summary -->
            <div class="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl p-6 mb-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <p class="text-indigo-100 text-sm font-medium">Cumulative GPA</p>
                        <p class="text-5xl font-bold mt-2">${currentStudent.gpa}</p>
                    </div>
                    <div>
                        <p class="text-indigo-100 text-sm font-medium">Academic Standing</p>
                        <p class="text-2xl font-semibold mt-2">${getAcademicStanding(currentStudent.gpa)}</p>
                    </div>
                </div>
            </div>
    `;
    
    // Display results by semester
    currentStudent.results.forEach((semester, index) => {
        html += `
            <div class="mb-6">
                <div class="bg-gray-100 px-4 py-3 rounded-t-lg border-b-2 border-indigo-600">
                    <h3 class="text-lg font-bold text-gray-800">${semester.semester}</h3>
                    <p class="text-sm text-gray-600">Semester GPA: <span class="font-semibold text-indigo-600">${semester.semesterGPA}</span></p>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="min-w-full bg-white">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Code</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Name</th>
                                <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
                                <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                                <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
        `;
        
        semester.courses.forEach(course => {
            html += `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${course.code}</td>
                    <td class="px-6 py-4 text-sm text-gray-700">${course.name}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">${course.credits}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">${course.score}%</td>
                    <td class="px-6 py-4 whitespace-nowrap text-center">
                        <span class="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${getGradeColor(course.grade)}">
                            ${course.grade}
                        </span>
                    </td>
                </tr>
            `;
        });
        
        html += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    });
    
    html += `
            <div class="mt-6 flex justify-end space-x-4">
                <button onclick="printResults()" class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print Results
                </button>
                <button onclick="downloadTranscript()" class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Transcript
                </button>
            </div>
        </div>
    `;
    
    section.innerHTML = html;
}

function loadCoursesSection() {
    const section = document.getElementById('courses-section');
    
    let html = `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">My Courses - ${currentStudent.level}</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    `;
    
    currentStudent.courses.forEach(course => {
        html += `
            <div class="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 hover:shadow-lg transition">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-lg font-bold text-gray-800">${course.code}</h3>
                        <p class="text-gray-600 mt-1">${course.name}</p>
                    </div>
                    <span class="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        ${course.credits} Credits
                    </span>
                </div>
                
                <div class="flex items-center text-gray-600 text-sm">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    ${course.instructor}
                </div>
                
                <div class="mt-4 pt-4 border-t border-indigo-200 flex space-x-2">
                    <button class="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium">
                        View Materials
                    </button>
                    <button class="flex-1 bg-white text-indigo-600 border border-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50 transition text-sm font-medium">
                        Assignments
                    </button>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
            
            <div class="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Course Registration
                </h3>
                <p class="text-gray-700 mb-4">Course registration for Semester 2, 2024/2025 will open on November 1, 2025.</p>
                <button class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                    Set Reminder
                </button>
            </div>
        </div>
    `;
    
    section.innerHTML = html;
}

function loadScheduleSection() {
    const section = document.getElementById('schedule-section');
    
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    
    let html = `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Class Schedule</h2>
            
            <div class="space-y-6">
    `;
    
    days.forEach(day => {
        const dayClasses = currentStudent.schedule.filter(s => s.day === day);
        
        html += `
            <div class="border rounded-xl overflow-hidden">
                <div class="bg-indigo-600 text-white px-6 py-3">
                    <h3 class="text-lg font-bold">${day}</h3>
                </div>
                <div class="p-4">
        `;
        
        if (dayClasses.length === 0) {
            html += '<p class="text-gray-500 text-sm">No classes scheduled</p>';
        } else {
            html += '<div class="space-y-3">';
            dayClasses.forEach(cls => {
                html += `
                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition">
                        <div class="flex-1">
                            <p class="font-semibold text-gray-800">${cls.course}</p>
                            <p class="text-sm text-gray-600 mt-1">${cls.time}</p>
                        </div>
                        <div class="flex items-center space-x-4">
                            <span class="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">${cls.type}</span>
                            <span class="text-sm text-gray-600 flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                ${cls.venue}
                            </span>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        html += `
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
            
            <div class="mt-6 flex justify-end">
                <button onclick="printSchedule()" class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print Schedule
                </button>
            </div>
        </div>
    `;
    
    section.innerHTML = html;
}

function loadAttendanceSection() {
    const section = document.getElementById('attendance-section');
    
    let html = `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Attendance Records</h2>
            
            <div class="overflow-x-auto">
                <table class="min-w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Code</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Present</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Total Classes</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Percentage</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
    `;
    
    currentStudent.attendance.forEach(record => {
        const status = getAttendanceStatus(record.percentage);
        html += `
            <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${record.course}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">${record.present}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">${record.total}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center font-semibold">${record.percentage.toFixed(1)}%</td>
                <td class="px-6 py-4 whitespace-nowrap text-center">
                    <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${status.color}">
                        ${status.text}
                    </span>
                </td>
            </tr>
        `;
    });
    
    html += `
                    </tbody>
                </table>
            </div>
            
            <div class="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p class="text-sm text-gray-700">
                    <span class="font-semibold">Note:</span> A minimum of 75% attendance is required for each course to be eligible for examinations.
                </p>
            </div>
        </div>
    `;
    
    section.innerHTML = html;
}

function loadProfileSection() {
    const section = document.getElementById('profile-section');
    
    let html = `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">My Profile</h2>
            
            <div class="flex flex-col md:flex-row gap-8">
                <!-- Profile Picture -->
                <div class="flex flex-col items-center">
                    <img src="${currentStudent.profileImage}" alt="Profile" class="w-32 h-32 rounded-full border-4 border-indigo-600 mb-4">
                    <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm">
                        Change Photo
                    </button>
                </div>
                
                <!-- Profile Information -->
                <div class="flex-1">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Student ID</label>
                            <input type="text" value="${currentStudent.id}" readonly class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input type="text" value="${currentStudent.name}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" value="${currentStudent.email}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Program</label>
                            <input type="text" value="${currentStudent.program}" readonly class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Level</label>
                            <input type="text" value="${currentStudent.level}" readonly class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Cumulative GPA</label>
                            <input type="text" value="${currentStudent.gpa}" readonly class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                        </div>
                    </div>
                    
                    <div class="mt-6">
                        <button onclick="saveProfile()" class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition mr-2">
                            Save Changes
                        </button>
                        <button onclick="changePassword()" class="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">
                            Change Password
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Academic Information -->
            <div class="mt-8 pt-8 border-t border-gray-200">
                <h3 class="text-xl font-bold text-gray-800 mb-4">Academic Summary</h3>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                        <p class="text-sm text-gray-600 mb-2">Total Courses Enrolled</p>
                        <p class="text-3xl font-bold text-indigo-600">${currentStudent.courses.length}</p>
                    </div>
                    
                    <div class="bg-green-50 rounded-lg p-4 border border-green-200">
                        <p class="text-sm text-gray-600 mb-2">Cumulative GPA</p>
                        <p class="text-3xl font-bold text-green-600">${currentStudent.gpa}</p>
                    </div>
                    
                    <div class="bg-purple-50 rounded-lg p-4 border border-purple-200">
                        <p class="text-sm text-gray-600 mb-2">Academic Standing</p>
                        <p class="text-xl font-bold text-purple-600">${getAcademicStanding(currentStudent.gpa)}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    section.innerHTML = html;
}

// Notification functions
function openNotificationModal() {
    const modal = document.getElementById('notificationModal');
    const notificationList = document.getElementById('notificationList');
    
    let html = '';
    
    if (currentStudent.notifications.length === 0) {
        html = '<p class="text-gray-500 text-center">No notifications</p>';
    } else {
        html = currentStudent.notifications.map(notif => `
            <div class="p-4 ${notif.read ? 'bg-gray-50' : 'bg-blue-50'} rounded-lg border ${notif.read ? 'border-gray-200' : 'border-blue-300'}">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <h4 class="font-semibold text-gray-800 ${notif.read ? '' : 'text-blue-900'}">${notif.title}</h4>
                        <p class="text-gray-600 text-sm mt-1">${notif.message}</p>
                        <p class="text-gray-400 text-xs mt-2">${notif.date}</p>
                    </div>
                    ${!notif.read ? '<span class="ml-2 w-2 h-2 bg-blue-600 rounded-full"></span>' : ''}
                </div>
            </div>
        `).join('');
    }
    
    notificationList.innerHTML = html;
    modal.classList.remove('hidden');
}

function closeNotificationModal() {
    document.getElementById('notificationModal').classList.add('hidden');
}

// Helper functions
function getGradeColor(grade) {
    const colors = {
        'A': 'bg-green-100 text-green-800',
        'A-': 'bg-green-100 text-green-800',
        'B+': 'bg-blue-100 text-blue-800',
        'B': 'bg-blue-100 text-blue-800',
        'B-': 'bg-blue-100 text-blue-800',
        'C+': 'bg-yellow-100 text-yellow-800',
        'C': 'bg-yellow-100 text-yellow-800',
        'C-': 'bg-orange-100 text-orange-800',
        'D': 'bg-red-100 text-red-800',
        'F': 'bg-red-200 text-red-900'
    };
    return colors[grade] || 'bg-gray-100 text-gray-800';
}

function getAcademicStanding(gpa) {
    if (gpa >= 3.6) return 'First Class';
    if (gpa >= 3.0) return 'Second Class Upper';
    if (gpa >= 2.5) return 'Second Class Lower';
    if (gpa >= 2.0) return 'Third Class';
    return 'Pass';
}

function getAttendanceStatus(percentage) {
    if (percentage >= 90) {
        return { text: 'Excellent', color: 'bg-green-100 text-green-800' };
    } else if (percentage >= 75) {
        return { text: 'Good', color: 'bg-blue-100 text-blue-800' };
    } else if (percentage >= 60) {
        return { text: 'Warning', color: 'bg-yellow-100 text-yellow-800' };
    } else {
        return { text: 'Critical', color: 'bg-red-100 text-red-800' };
    }
}

// Action functions
function printResults() {
    alert('Printing results... This would open a print-friendly version of your results.');
}

function downloadTranscript() {
    alert('Downloading transcript... This would generate a PDF of your academic transcript.');
}

function printSchedule() {
    alert('Printing schedule... This would open a print-friendly version of your schedule.');
}

function saveProfile() {
    alert('Profile saved successfully!');
}

function changePassword() {
    alert('This would open a password change dialog.');
}

// Close modal when clicking outside
document.getElementById('notificationModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeNotificationModal();
    }
});
