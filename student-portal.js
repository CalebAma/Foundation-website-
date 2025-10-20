(function() {
  'use strict';

  // ---- Mock Data -----------------------------------------------------------
  const gradePointsMap = {
    'A': 4.0,
    'B+': 3.5,
    'B': 3.0,
    'C+': 2.5,
    'C': 2.0,
    'D': 1.0,
    'F': 0.0
  };

  const mockDatabase = {
    availableCourses: [
      { code: 'CS203', title: 'Algorithms', credits: 3 },
      { code: 'CS205', title: 'Computer Architecture', credits: 3 },
      { code: 'MA203', title: 'Linear Algebra', credits: 3 },
      { code: 'CS207', title: 'Databases', credits: 3 },
      { code: 'CS209', title: 'Operating Systems', credits: 3 }
    ],
    students: {
      'S123456': {
        password: 'password123',
        profile: {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+233201234567',
          address: 'CAPE COAST',
          program: 'BSc. Computer Science',
          level: 200
        },
        fees: { totalDue: 1500 },
        payments: [
          { date: '2025-01-10', ref: 'INV-1001', amount: 500, method: 'Card', note: 'Part payment' }
        ],
        coursesRegistered: ['CS201', 'MA201', 'CS202'],
        results: [
          {
            session: '2024/2025',
            semester: 'First',
            courses: [
              { code: 'CS101', title: 'Introduction to Computing', credits: 3, grade: 'A' },
              { code: 'MA101', title: 'Calculus I', credits: 3, grade: 'B+' },
              { code: 'EN101', title: 'Communication Skills', credits: 2, grade: 'B' },
              { code: 'CS102', title: 'Programming I', credits: 3, grade: 'A' }
            ]
          },
          {
            session: '2024/2025',
            semester: 'Second',
            courses: [
              { code: 'CS201', title: 'Data Structures', credits: 3, grade: 'B+' },
              { code: 'MA201', title: 'Calculus II', credits: 3, grade: 'B' },
              { code: 'ST201', title: 'Statistics', credits: 3, grade: 'C+' },
              { code: 'CS202', title: 'Programming II', credits: 3, grade: 'A' }
            ]
          }
        ]
      },
      'S654321': {
        password: 'mypassword',
        profile: {
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '+233209876543',
          address: 'ACCRA',
          program: 'BBA. Business Administration',
          level: 300
        },
        fees: { totalDue: 1800 },
        payments: [
          { date: '2025-02-01', ref: 'INV-2002', amount: 700, method: 'Mobile Money', note: '' }
        ],
        coursesRegistered: ['BA301', 'BA303', 'BA305'],
        results: [
          {
            session: '2024/2025',
            semester: 'First',
            courses: [
              { code: 'BA201', title: 'Microeconomics', credits: 3, grade: 'B+' },
              { code: 'BA203', title: 'Accounting I', credits: 3, grade: 'B' },
              { code: 'BA205', title: 'Business Law', credits: 2, grade: 'A' },
              { code: 'BA207', title: 'Marketing', credits: 3, grade: 'B' }
            ]
          },
          {
            session: '2024/2025',
            semester: 'Second',
            courses: [
              { code: 'BA301', title: 'Macroeconomics', credits: 3, grade: 'B' },
              { code: 'BA303', title: 'Accounting II', credits: 3, grade: 'C+' },
              { code: 'BA305', title: 'Business Ethics', credits: 2, grade: 'A' },
              { code: 'BA307', title: 'Operations Mgmt', credits: 3, grade: 'B+' }
            ]
          }
        ]
      }
    }
  };

  // ---- Storage & Session ---------------------------------------------------
  const SESSION_KEY = 'student_portal_session';
  function setSession(studentId) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ studentId }));
  }
  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }
  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function storageKey(studentId) { return `student_data_${studentId}`; }
  function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function loadStudentData(studentId) {
    const stored = localStorage.getItem(storageKey(studentId));
    if (stored) {
      try { return JSON.parse(stored); } catch (_) { /* fallthrough */ }
    }
    const base = mockDatabase.students[studentId];
    return base ? deepClone(base) : null;
  }
  function saveStudentData(studentId, data) {
    localStorage.setItem(storageKey(studentId), JSON.stringify(data));
  }

  // ---- GPA Utils -----------------------------------------------------------
  function calculateGpa(courses) {
    let totalCredits = 0;
    let totalPoints = 0;
    for (const course of courses) {
      const points = gradePointsMap[course.grade] ?? 0;
      totalCredits += course.credits;
      totalPoints += points * course.credits;
    }
    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    return { totalCredits, totalPoints, gpa: Number(gpa.toFixed(2)) };
  }

  function calculateCumulative(student) {
    let allCourses = [];
    for (const term of student.results) {
      allCourses = allCourses.concat(term.courses);
    }
    return calculateGpa(allCourses);
  }

  // ---- DOM Helpers ---------------------------------------------------------
  function byId(id) { return document.getElementById(id); }
  function formatCurrency(amount) {
    const num = Number(amount) || 0;
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(num);
  }
  function generateRef() { return 'REF-' + Math.random().toString(36).slice(2, 8).toUpperCase(); }

  // ---- Rendering -----------------------------------------------------------
  function renderDashboard(student) {
    const cum = calculateCumulative(student);
    byId('cgpa').textContent = cum.gpa.toFixed(2);
    byId('total-credits').textContent = String(cum.totalCredits);
    const { paid, balance } = computeFees(student);
    byId('balance').textContent = formatCurrency(balance);
  }

  function uniqueTerms(results) {
    return results.map(r => `${r.session} – ${r.semester}`);
  }

  function renderTermsSelect(student) {
    const select = byId('term-select');
    select.innerHTML = '';
    const terms = uniqueTerms(student.results);
    for (const term of terms) {
      const opt = document.createElement('option');
      opt.value = term;
      opt.textContent = term;
      select.appendChild(opt);
    }
  }

  function renderResults(student) {
    const container = byId('results-container');
    const term = byId('term-select').value;
    const [session, semester] = term.split(' – ').map(s => s.trim());
    const termData = student.results.find(r => r.session === session && r.semester === semester);
    if (!termData) { container.innerHTML = '<p class="text-gray-600">No results found for selection.</p>'; return; }

    const summary = calculateGpa(termData.courses);

    const rows = termData.courses.map(c => `
      <tr class="border-t">
        <td class="px-4 py-2 whitespace-nowrap text-sm text-gray-800">${c.code}</td>
        <td class="px-4 py-2 text-sm text-gray-800">${c.title}</td>
        <td class="px-4 py-2 text-sm text-gray-800 text-center">${c.credits}</td>
        <td class="px-4 py-2 text-sm font-semibold text-gray-900 text-center">${c.grade}</td>
      </tr>
    `).join('');

    container.innerHTML = `
      <div class="flex items-center justify-between mb-3">
        <h4 class="text-lg font-semibold">${session} • ${semester} Semester</h4>
        <div class="text-sm text-gray-600">Credits: <span class="font-semibold">${summary.totalCredits}</span> • GPA: <span class="font-semibold">${summary.gpa.toFixed(2)}</span></div>
      </div>
      <table class="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
        <thead class="bg-gray-50">
          <tr class="text-left text-sm text-gray-600">
            <th class="px-4 py-2">Course Code</th>
            <th class="px-4 py-2">Course Title</th>
            <th class="px-4 py-2 text-center">Credits</th>
            <th class="px-4 py-2 text-center">Grade</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          ${rows}
        </tbody>
      </table>
    `;
  }

  function renderProfile(student) {
    byId('profile-name').value = student.profile.name || '';
    byId('profile-email').value = student.profile.email || '';
    byId('profile-phone').value = student.profile.phone || '';
    byId('profile-address').value = student.profile.address || '';
    byId('profile-program').value = student.profile.program || '';
    byId('profile-level').value = String(student.profile.level || '');
  }

  function renderAvailableCourses(student) {
    const container = byId('available-courses');
    const registeredSet = new Set(student.coursesRegistered || []);
    const available = mockDatabase.availableCourses.filter(c => !registeredSet.has(c.code));

    if (available.length === 0) {
      container.innerHTML = '<p class="text-gray-600 text-sm">No more courses available to add.</p>';
      return;
    }

    const rows = available.map(c => `
      <tr class="border-t">
        <td class="px-4 py-2 whitespace-nowrap text-sm text-gray-800">${c.code}</td>
        <td class="px-4 py-2 text-sm text-gray-800">${c.title}</td>
        <td class="px-4 py-2 text-sm text-gray-800 text-center">${c.credits}</td>
        <td class="px-4 py-2 text-right">
          <button data-add-course="${c.code}" class="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg text-xs font-medium">Add</button>
        </td>
      </tr>
    `).join('');

    container.innerHTML = `
      <table class="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
        <thead class="bg-gray-50">
          <tr class="text-left text-sm text-gray-600">
            <th class="px-4 py-2">Code</th>
            <th class="px-4 py-2">Title</th>
            <th class="px-4 py-2 text-center">Credits</th>
            <th class="px-4 py-2 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          ${rows}
        </tbody>
      </table>
    `;

    container.querySelectorAll('[data-add-course]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-add-course');
        if (!student.coursesRegistered.includes(code)) {
          student.coursesRegistered.push(code);
          saveCurrentStudent(student);
          renderAvailableCourses(student);
          renderRegisteredCourses(student);
        }
      });
    });
  }

  function renderRegisteredCourses(student) {
    const container = byId('registered-courses');
    const detailsMap = new Map(mockDatabase.availableCourses.map(c => [c.code, c]));

    if (!student.coursesRegistered || student.coursesRegistered.length === 0) {
      container.innerHTML = '<p class="text-gray-600 text-sm">No courses registered yet.</p>';
      return;
    }

    const rows = student.coursesRegistered.map(code => {
      const c = detailsMap.get(code) || { code, title: 'Elective / Legacy', credits: 0 };
      return `
        <tr class="border-t">
          <td class="px-4 py-2 whitespace-nowrap text-sm text-gray-800">${c.code}</td>
          <td class="px-4 py-2 text-sm text-gray-800">${c.title}</td>
          <td class="px-4 py-2 text-sm text-gray-800 text-center">${c.credits}</td>
          <td class="px-4 py-2 text-right">
            <button data-remove-course="${c.code}" class="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-3 py-1.5 rounded-lg text-xs font-medium">Remove</button>
          </td>
        </tr>`;
    }).join('');

    container.innerHTML = `
      <table class="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
        <thead class="bg-gray-50">
          <tr class="text-left text-sm text-gray-600">
            <th class="px-4 py-2">Code</th>
            <th class="px-4 py-2">Title</th>
            <th class="px-4 py-2 text-center">Credits</th>
            <th class="px-4 py-2 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          ${rows}
        </tbody>
      </table>
    `;

    container.querySelectorAll('[data-remove-course]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-remove-course');
        const idx = student.coursesRegistered.indexOf(code);
        if (idx >= 0) {
          student.coursesRegistered.splice(idx, 1);
          saveCurrentStudent(student);
          renderAvailableCourses(student);
          renderRegisteredCourses(student);
        }
      });
    });
  }

  function computeFees(student) {
    const totalDue = Number(student.fees?.totalDue || 0);
    const paid = (student.payments || []).reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const balance = Math.max(0, totalDue - paid);
    return { totalDue, paid, balance };
  }

  function renderPayments(student) {
    const { totalDue, paid, balance } = computeFees(student);
    byId('fees-due').textContent = formatCurrency(totalDue);
    byId('fees-paid').textContent = formatCurrency(paid);
    byId('fees-balance').textContent = formatCurrency(balance);

    const container = byId('payments-history');
    if (!student.payments || student.payments.length === 0) {
      container.innerHTML = '<p class="text-gray-600 text-sm">No payments yet.</p>';
      return;
    }

    const rows = student.payments.map(p => `
      <tr class="border-t">
        <td class="px-4 py-2 whitespace-nowrap text-sm text-gray-800">${p.date}</td>
        <td class="px-4 py-2 text-sm text-gray-800">${p.ref}</td>
        <td class="px-4 py-2 text-sm text-gray-800">${p.method}</td>
        <td class="px-4 py-2 text-sm font-semibold text-gray-900 text-right">${formatCurrency(p.amount)}</td>
        <td class="px-4 py-2 text-sm text-gray-600">${p.note || ''}</td>
      </tr>
    `).join('');

    container.innerHTML = `
      <table class="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
        <thead class="bg-gray-50">
          <tr class="text-left text-sm text-gray-600">
            <th class="px-4 py-2">Date</th>
            <th class="px-4 py-2">Reference</th>
            <th class="px-4 py-2">Method</th>
            <th class="px-4 py-2 text-right">Amount</th>
            <th class="px-4 py-2">Note</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          ${rows}
        </tbody>
      </table>
    `;
  }

  // ---- Navigation & View Switching ----------------------------------------
  const viewIds = ['dashboard', 'results', 'profile', 'registration', 'payments'];
  function showView(view) {
    for (const id of viewIds) {
      const el = byId(`${id}-view`);
      if (!el) continue;
      if (id === view) { el.classList.remove('hidden'); }
      else { el.classList.add('hidden'); }
    }
    document.querySelectorAll('.portal-nav-item').forEach(btn => {
      const active = btn.getAttribute('data-target') === view;
      btn.classList.toggle('bg-indigo-50', active);
      btn.classList.toggle('text-indigo-700', active);
      btn.classList.toggle('border', !active);
      btn.classList.toggle('border-gray-200', !active);
    });
  }

  function saveCurrentStudent(student) {
    const id = currentStudentId();
    if (id) saveStudentData(id, student);
  }

  function currentStudentId() {
    const s = getSession();
    return s?.studentId || null;
  }

  function currentStudent() {
    const id = currentStudentId();
    return id ? loadStudentData(id) : null;
  }

  function hydrateHeader(student) {
    byId('student-name').textContent = student.profile.name;
    byId('student-program').textContent = student.profile.program;
    byId('student-level').textContent = String(student.profile.level);
  }

  function afterLoginSetup(student) {
    byId('login-view').classList.add('hidden');
    byId('app-view').classList.remove('hidden');
    byId('logout-button').classList.remove('hidden');

    hydrateHeader(student);
    renderDashboard(student);

    // Results
    renderTermsSelect(student);
    renderResults(student);

    // Profile
    renderProfile(student);

    // Registration
    renderAvailableCourses(student);
    renderRegisteredCourses(student);

    // Payments
    renderPayments(student);

    showView('dashboard');
  }

  function logout() {
    clearSession();
    byId('app-view').classList.add('hidden');
    byId('login-view').classList.remove('hidden');
    byId('logout-button').classList.add('hidden');
  }

  // ---- Event Wiring --------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    // Existing session?
    const session = getSession();
    if (session && mockDatabase.students[session.studentId]) {
      const student = currentStudent() || loadStudentData(session.studentId);
      if (student) { afterLoginSetup(student); }
    }

    // Login
    const loginForm = byId('login-form');
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = (byId('studentId').value || '').trim();
      const pw = (byId('password').value || '').trim();
      const base = mockDatabase.students[id];
      const errorEl = byId('login-error');

      if (!id || !pw) {
        errorEl.textContent = 'Please enter Student ID and password.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (!base || base.password !== pw) {
        errorEl.textContent = 'Invalid credentials. Try the demo accounts shown below the form.';
        errorEl.classList.remove('hidden');
        return;
      }

      errorEl.classList.add('hidden');
      setSession(id);
      const student = loadStudentData(id);
      saveStudentData(id, student); // ensure a stored copy exists
      afterLoginSetup(student);
      byId('studentId').value = '';
      byId('password').value = '';
    });

    // Logout
    byId('logout-button').addEventListener('click', logout);
    byId('logout-button-2').addEventListener('click', logout);

    // Nav
    document.querySelectorAll('.portal-nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        const student = currentStudent();
        if (!student) return;

        if (target === 'results') {
          renderTermsSelect(student);
          renderResults(student);
        } else if (target === 'profile') {
          renderProfile(student);
        } else if (target === 'registration') {
          renderAvailableCourses(student);
          renderRegisteredCourses(student);
        } else if (target === 'payments') {
          renderPayments(student);
        } else if (target === 'dashboard') {
          renderDashboard(student);
        }

        showView(target);
      });
    });

    // Results interactions
    byId('term-select').addEventListener('change', () => {
      const student = currentStudent();
      if (student) renderResults(student);
    });
    byId('print-results').addEventListener('click', () => {
      window.print();
    });

    // Profile save
    byId('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const student = currentStudent();
      if (!student) return;
      const name = byId('profile-name').value.trim();
      const email = byId('profile-email').value.trim();
      const phone = byId('profile-phone').value.trim();
      const address = byId('profile-address').value.trim();

      if (!name || !email || !phone) { return; }

      student.profile.name = name;
      student.profile.email = email;
      student.profile.phone = phone;
      student.profile.address = address;
      saveCurrentStudent(student);
      hydrateHeader(student);

      const status = byId('profile-status');
      status.classList.remove('hidden');
      setTimeout(() => status.classList.add('hidden'), 1500);
    });

    // Registration handled in render functions via delegated events

    // Payments add
    byId('payment-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const student = currentStudent();
      if (!student) return;
      const amount = Number(byId('payment-amount').value || 0);
      const method = byId('payment-method').value || 'Cash';
      const note = byId('payment-note').value.trim();
      if (!(amount > 0)) return;

      const today = new Date();
      const date = today.toISOString().slice(0, 10);
      const ref = generateRef();

      student.payments = student.payments || [];
      student.payments.push({ date, ref, amount, method, note });
      saveCurrentStudent(student);

      byId('payment-amount').value = '';
      byId('payment-note').value = '';

      renderPayments(student);
      renderDashboard(student);
    });
  });
})();
