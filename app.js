// Navigation logic
function showSection(sectionId) {
    const sections = document.querySelectorAll('.portal-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }
}

// Authentication handling
function handleLogin(event) {
    event.preventDefault();
    const studentId = document.getElementById('studentId').value;
    
    if (studentId) {
        alert('Login Successful!');
        document.getElementById('studentName').innerText = "Student (" + studentId + ")";
        showSection('dashboard');
    }
}