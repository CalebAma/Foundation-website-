// Student data storage (in a real application, this would be on a server)
const studentsData = {
    'STU001': {
        id: 'STU001',
        password: 'password123',
        name: 'John Mensah',
        email: 'john.mensah@student.amartey.edu',
        program: 'Computer Science',
        level: 'Level 300',
        gpa: 3.75,
        profileImage: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=JM',
        courses: [
            { code: 'CS301', name: 'Data Structures & Algorithms', credits: 3, instructor: 'Dr. Ama Kwarteng' },
            { code: 'CS302', name: 'Database Systems', credits: 3, instructor: 'Prof. Kwame Addo' },
            { code: 'CS303', name: 'Web Development', credits: 3, instructor: 'Dr. Yaa Asantewaa' },
            { code: 'MTH301', name: 'Discrete Mathematics', credits: 3, instructor: 'Dr. Kofi Mensah' },
            { code: 'CS304', name: 'Software Engineering', credits: 3, instructor: 'Dr. Esi Baidoo' }
        ],
        results: [
            {
                semester: 'Semester 1, 2024/2025',
                courses: [
                    { code: 'CS301', name: 'Data Structures & Algorithms', grade: 'A', score: 85, credits: 3 },
                    { code: 'CS302', name: 'Database Systems', grade: 'B+', score: 78, credits: 3 },
                    { code: 'CS303', name: 'Web Development', grade: 'A', score: 92, credits: 3 },
                    { code: 'MTH301', name: 'Discrete Mathematics', grade: 'B', score: 75, credits: 3 },
                    { code: 'CS304', name: 'Software Engineering', grade: 'A-', score: 82, credits: 3 }
                ],
                semesterGPA: 3.67
            },
            {
                semester: 'Semester 2, 2023/2024',
                courses: [
                    { code: 'CS201', name: 'Object-Oriented Programming', grade: 'A', score: 88, credits: 3 },
                    { code: 'CS202', name: 'Computer Architecture', grade: 'A-', score: 81, credits: 3 },
                    { code: 'CS203', name: 'Operating Systems', grade: 'B+', score: 79, credits: 3 },
                    { code: 'MTH201', name: 'Linear Algebra', grade: 'A', score: 90, credits: 3 }
                ],
                semesterGPA: 3.82
            }
        ],
        attendance: [
            { course: 'CS301', present: 12, total: 14, percentage: 85.7 },
            { course: 'CS302', present: 13, total: 14, percentage: 92.9 },
            { course: 'CS303', present: 14, total: 14, percentage: 100 },
            { course: 'MTH301', present: 11, total: 14, percentage: 78.6 },
            { course: 'CS304', present: 13, total: 14, percentage: 92.9 }
        ],
        schedule: [
            { day: 'Monday', time: '08:00 AM - 10:00 AM', course: 'CS301', venue: 'LT1', type: 'Lecture' },
            { day: 'Monday', time: '02:00 PM - 04:00 PM', course: 'CS302', venue: 'LT2', type: 'Lecture' },
            { day: 'Tuesday', time: '10:00 AM - 12:00 PM', course: 'CS303', venue: 'Lab A', type: 'Practical' },
            { day: 'Wednesday', time: '08:00 AM - 10:00 AM', course: 'MTH301', venue: 'LT3', type: 'Lecture' },
            { day: 'Thursday', time: '02:00 PM - 04:00 PM', course: 'CS304', venue: 'LT1', type: 'Lecture' },
            { day: 'Friday', time: '10:00 AM - 12:00 PM', course: 'CS301', venue: 'Lab B', type: 'Tutorial' }
        ],
        notifications: [
            { id: 1, title: 'Semester Results Released', message: 'Your semester 1 results are now available', date: '2025-10-15', read: false },
            { id: 2, title: 'Course Registration Reminder', message: 'Course registration for next semester closes in 5 days', date: '2025-10-18', read: false },
            { id: 3, title: 'Library Fee Payment', message: 'Please clear your outstanding library fees', date: '2025-10-10', read: true }
        ]
    },
    'STU002': {
        id: 'STU002',
        password: 'password123',
        name: 'Ama Osei',
        email: 'ama.osei@student.amartey.edu',
        program: 'Business Administration',
        level: 'Level 200',
        gpa: 3.45,
        profileImage: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=AO',
        courses: [
            { code: 'BUS201', name: 'Marketing Management', credits: 3, instructor: 'Dr. Kwesi Annan' },
            { code: 'BUS202', name: 'Financial Accounting', credits: 3, instructor: 'Prof. Akosua Frimpong' },
            { code: 'BUS203', name: 'Organizational Behavior', credits: 3, instructor: 'Dr. Yaw Boateng' },
            { code: 'ECO201', name: 'Microeconomics', credits: 3, instructor: 'Dr. Efua Mensah' }
        ],
        results: [
            {
                semester: 'Semester 1, 2024/2025',
                courses: [
                    { code: 'BUS201', name: 'Marketing Management', grade: 'B+', score: 78, credits: 3 },
                    { code: 'BUS202', name: 'Financial Accounting', grade: 'A-', score: 82, credits: 3 },
                    { code: 'BUS203', name: 'Organizational Behavior', grade: 'B', score: 74, credits: 3 },
                    { code: 'ECO201', name: 'Microeconomics', grade: 'B+', score: 77, credits: 3 }
                ],
                semesterGPA: 3.45
            }
        ],
        attendance: [
            { course: 'BUS201', present: 13, total: 14, percentage: 92.9 },
            { course: 'BUS202', present: 12, total: 14, percentage: 85.7 },
            { course: 'BUS203', present: 14, total: 14, percentage: 100 },
            { course: 'ECO201', present: 11, total: 14, percentage: 78.6 }
        ],
        schedule: [
            { day: 'Monday', time: '10:00 AM - 12:00 PM', course: 'BUS201', venue: 'LT4', type: 'Lecture' },
            { day: 'Tuesday', time: '08:00 AM - 10:00 AM', course: 'BUS202', venue: 'LT5', type: 'Lecture' },
            { day: 'Wednesday', time: '02:00 PM - 04:00 PM', course: 'BUS203', venue: 'LT4', type: 'Lecture' },
            { day: 'Thursday', time: '10:00 AM - 12:00 PM', course: 'ECO201', venue: 'LT6', type: 'Lecture' }
        ],
        notifications: [
            { id: 1, title: 'Semester Results Released', message: 'Your semester 1 results are now available', date: '2025-10-15', read: false },
            { id: 2, title: 'Field Trip Announcement', message: 'Marketing class field trip scheduled for next week', date: '2025-10-17', read: false }
        ]
    },
    'STU003': {
        id: 'STU003',
        password: 'password123',
        name: 'Kwabena Ansah',
        email: 'kwabena.ansah@student.amartey.edu',
        program: 'Civil Engineering',
        level: 'Level 400',
        gpa: 3.92,
        profileImage: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=KA',
        courses: [
            { code: 'CE401', name: 'Structural Design', credits: 4, instructor: 'Eng. Abena Owusu' },
            { code: 'CE402', name: 'Transportation Engineering', credits: 3, instructor: 'Dr. Nana Mensah' },
            { code: 'CE403', name: 'Construction Management', credits: 3, instructor: 'Eng. Kojo Asare' },
            { code: 'CE404', name: 'Environmental Engineering', credits: 3, instructor: 'Dr. Serwaa Agyeman' }
        ],
        results: [
            {
                semester: 'Semester 1, 2024/2025',
                courses: [
                    { code: 'CE401', name: 'Structural Design', grade: 'A', score: 90, credits: 4 },
                    { code: 'CE402', name: 'Transportation Engineering', grade: 'A', score: 88, credits: 3 },
                    { code: 'CE403', name: 'Construction Management', grade: 'A', score: 92, credits: 3 },
                    { code: 'CE404', name: 'Environmental Engineering', grade: 'A-', score: 85, credits: 3 }
                ],
                semesterGPA: 3.92
            }
        ],
        attendance: [
            { course: 'CE401', present: 14, total: 14, percentage: 100 },
            { course: 'CE402', present: 13, total: 14, percentage: 92.9 },
            { course: 'CE403', present: 14, total: 14, percentage: 100 },
            { course: 'CE404', present: 13, total: 14, percentage: 92.9 }
        ],
        schedule: [
            { day: 'Monday', time: '08:00 AM - 11:00 AM', course: 'CE401', venue: 'Eng Block A', type: 'Lecture' },
            { day: 'Tuesday', time: '02:00 PM - 04:00 PM', course: 'CE402', venue: 'Eng Block B', type: 'Lecture' },
            { day: 'Wednesday', time: '10:00 AM - 12:00 PM', course: 'CE403', venue: 'Eng Block A', type: 'Lecture' },
            { day: 'Friday', time: '08:00 AM - 10:00 AM', course: 'CE404', venue: 'Eng Block C', type: 'Lecture' }
        ],
        notifications: [
            { id: 1, title: 'Project Submission Deadline', message: 'Final year project report due in 2 weeks', date: '2025-10-19', read: false },
            { id: 2, title: 'Results Available', message: 'Your semester results have been published', date: '2025-10-15', read: true }
        ]
    }
};

// Authentication functions
function login(studentId, password) {
    const student = studentsData[studentId];
    
    if (student && student.password === password) {
        // Store session in localStorage
        localStorage.setItem('currentStudent', studentId);
        localStorage.setItem('isLoggedIn', 'true');
        return true;
    }
    
    return false;
}

function logout() {
    localStorage.removeItem('currentStudent');
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'student-portal.html';
}

function getCurrentStudent() {
    const studentId = localStorage.getItem('currentStudent');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn === 'true' && studentId) {
        return studentsData[studentId];
    }
    
    return null;
}

function checkAuth() {
    const student = getCurrentStudent();
    if (!student) {
        window.location.href = 'student-portal.html';
    }
    return student;
}

// Grade calculation helpers
function getGradePoint(grade) {
    const gradePoints = {
        'A': 4.0,
        'A-': 3.7,
        'B+': 3.3,
        'B': 3.0,
        'B-': 2.7,
        'C+': 2.3,
        'C': 2.0,
        'C-': 1.7,
        'D+': 1.3,
        'D': 1.0,
        'F': 0.0
    };
    return gradePoints[grade] || 0;
}

function calculateGPA(courses) {
    let totalPoints = 0;
    let totalCredits = 0;
    
    courses.forEach(course => {
        const gradePoint = getGradePoint(course.grade);
        totalPoints += gradePoint * course.credits;
        totalCredits += course.credits;
    });
    
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
}
