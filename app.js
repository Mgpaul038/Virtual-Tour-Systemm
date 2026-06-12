// --- Persistent Data & Seeding ---
const initialLocations = [
    {
        id: 'main-gate',
        title: 'Central Entrance & Main Lobby',
        description: 'The entrance lobby of the main building of East Africa University. Serves as the central directory for all four floors.',
        icon: 'buildings',
        image: './Assets/campus-hero.png',
        pan: 0,
        coordinates: { lat: 2.0461, lng: 45.3433 },
        directions: 'Enter through the front gates into the spacious grand lobby. Information boards and elevators are straight ahead.',
        routeSteps: [
            'Enter the main gates of the university campus.',
            'Cross the plaza to the double glass doors.',
            'Arrive at the central lobby on the Ground/1st Floor.'
        ],
        facility: 'Administration',
        floor: '1',
        hotspots: [
            { left: '20%', top: '65%', targetId: 'classes-f1', label: 'First Floor Classroom Wing' },
            { left: '50%', top: '60%', targetId: 'library', label: 'Central Library' },
            { left: '80%', top: '65%', targetId: 'labs', label: 'Science & IT Laboratories' }
        ]
    },
    {
        id: 'library',
        title: 'Central Library',
        description: 'State-of-the-art research library with thousands of physical and digital resources, situated on the first floor.',
        icon: 'books',
        image: './Assets/library.png',
        pan: -20,
        coordinates: { lat: 2.0472, lng: 45.3428 },
        directions: 'Located on the first floor (ground floor) in the south wing, just off the main entrance lobby.',
        routeSteps: [
            'From the lobby, take the south corridor.',
            'Follow the signage to the double wooden library doors.',
            'Enter the central reading area.'
        ],
        facility: 'Library',
        floor: '1',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'main-gate', label: 'Return to Main Lobby' },
            { left: '85%', top: '55%', targetId: 'engineering-library', label: 'Elevator to Engineering Library (Floor 3)' }
        ]
    },
    {
        id: 'labs',
        title: 'Science & Computer Laboratories',
        description: 'Equipped with 1 main advanced computer lab and multiple science practical stations on the first floor.',
        icon: 'desktop-tower',
        image: './Assets/lab.png',
        pan: 10,
        coordinates: { lat: 2.0453, lng: 45.3421 },
        directions: 'Walk past the library towards the north wing of the first floor.',
        routeSteps: [
            'From the lobby, take the north corridor.',
            'Go past the administrative desks.',
            'The computer and science labs are on your right.'
        ],
        facility: 'Laboratories',
        floor: '1',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'main-gate', label: 'Return to Main Lobby' }
        ]
    },
    {
        id: 'classes-f1',
        title: 'First Floor Classroom Wing',
        description: 'Contains 5 modern smart classrooms equipped with interactive whiteboard screens and learning stations.',
        icon: 'chalkboard-teacher',
        image: './Assets/class.jpg',
        pan: 0,
        coordinates: { lat: 2.0465, lng: 45.3422 },
        directions: 'From the main lobby, take the left hallway of the first floor.',
        routeSteps: [
            'From the lobby, enter the West Academic Wing.',
            'Walk down the hall to view classrooms 101 through 105.',
            'Tutorial spaces are on the left.'
        ],
        facility: 'Academic Classes',
        floor: '1',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'main-gate', label: 'Return to Main Lobby' },
            { left: '85%', top: '50%', targetId: 'classes-f2', label: 'Stairs to Second Floor Classrooms' }
        ]
    },
    {
        id: 'classes-f2',
        title: 'Second Floor Classroom Wing',
        description: 'Contains 10 advanced study classrooms, seminar rooms, and lecture halls for specialized degrees.',
        icon: 'chalkboard',
        image: './Assets/class.jpg',
        pan: 0,
        coordinates: { lat: 2.0465, lng: 45.3424 },
        directions: 'Take the main stairs or elevator to the second floor and follow the academic corridor.',
        routeSteps: [
            'Take the elevator or stairs to Floor 2.',
            'Turn left at the student lounge area.',
            'Browse the corridor for classrooms 201 through 210.'
        ],
        facility: 'Academic Classes',
        floor: '2',
        hotspots: [
            { left: '15%', top: '50%', targetId: 'classes-f1', label: 'Stairs down to First Floor' },
            { left: '50%', top: '65%', targetId: 'auditorium', label: 'Go to Main Auditorium (Floor 2)' },
            { left: '85%', top: '50%', targetId: 'hod-offices', label: 'Stairs up to HOD Offices (Floor 3)' }
        ]
    },
    {
        id: 'auditorium',
        title: 'Main Auditorium & Events Center',
        description: 'A grand lecture and events hall located on the second floor, designed for guest lectures and graduation events.',
        icon: 'users-three',
        image: './Assets/auditorium.png',
        pan: 0,
        coordinates: { lat: 2.0478, lng: 45.3435 },
        directions: 'Walk along the central hallway of the second floor; the auditorium double doors are adjacent to the lounge.',
        routeSteps: [
            'Take the stairs to Floor 2.',
            'Walk straight past the study pods.',
            'Enter the large acoustic doors of the main auditorium.'
        ],
        facility: 'Events',
        floor: '2',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'classes-f2', label: 'Return to Second Floor Hallway' }
        ]
    },
    {
        id: 'hod-offices',
        title: 'HOD Offices & Faculty Suite',
        description: 'Dedicated administration wing hosting the Head of Department offices and student counseling suite on the third floor.',
        icon: 'briefcase',
        image: './Assets/hod_office.png',
        pan: 0,
        coordinates: { lat: 2.0458, lng: 45.3435 },
        directions: 'Take the elevator to the third floor, Suite 300, located at the end of the east administrative wing.',
        routeSteps: [
            'Go up to the third floor.',
            'Follow the signage to the Administrative and Faculty wing.',
            'Report to the reception desk for department heads.'
        ],
        facility: 'Administration',
        floor: '3',
        hotspots: [
            { left: '15%', top: '50%', targetId: 'classes-f2', label: 'Stairs down to Second Floor' },
            { left: '50%', top: '65%', targetId: 'lecturers-hall', label: 'Go to Lecturer\'s Hall' },
            { left: '85%', top: '50%', targetId: 'admin-block', label: 'Stairs up to Floor 4 (Admin Block)' }
        ]
    },
    {
        id: 'lecturers-hall',
        title: 'Lecturer\'s Hall & Seminar Center',
        description: 'Sleek, stadium-style tiered lecture theater designed for senior lectures, seminars, and thesis presentations.',
        icon: 'projector-screen',
        image: './Assets/lecturer_hall.png',
        pan: 0,
        coordinates: { lat: 2.0475, lng: 45.3440 },
        directions: 'Located on the third floor, directly opposite the HOD offices and faculty advisory room.',
        routeSteps: [
            'Take the elevator to Floor 3.',
            'Turn right at the department reception desks.',
            'Enter the large glass double doors to the Lecturer\'s Hall.'
        ],
        facility: 'Academic Classes',
        floor: '3',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'hod-offices', label: 'Return to HOD Offices' }
        ]
    },
    {
        id: 'engineering-library',
        title: 'Engineering & Tech Library',
        description: 'Technical study space and collection dedicated to engineering, technology, and mathematical sciences on Floor 3.',
        icon: 'bookmarks',
        image: './Assets/library.png',
        pan: -10,
        coordinates: { lat: 2.0457, lng: 45.3439 },
        directions: 'Located in the north wing of the third floor, featuring computing hubs and architectural draft tables.',
        routeSteps: [
            'Go up to Floor 3.',
            'Follow the corridor to the tech resources division.',
            'Enter the card-access engineering archives.'
        ],
        facility: 'Library',
        floor: '3',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'library', label: 'Go down to Central Library (Floor 1)' }
        ]
    },
    {
        id: 'digital-library',
        title: 'Digital Library & Innovation Hub',
        description: 'Modern digital study lounge on the top floor with computer terminals and 24/7 online database access.',
        icon: 'monitor-play',
        image: './Assets/library.png',
        pan: -18,
        coordinates: { lat: 2.0464, lng: 45.3448 },
        directions: 'Take the elevator to the fourth floor and turn right at the main lobby.',
        routeSteps: [
            'Take the elevator or stairs to the fourth floor.',
            'Follow the signs for the Innovation and Tech hub.',
            'Enter the secure biometric card readers area.'
        ],
        facility: 'Library',
        floor: '4',
        hotspots: [
            { left: '15%', top: '75%', targetId: 'admin-block', label: 'Go to Administration Block (Floor 4)' }
        ]
    },
    {
        id: 'admin-block',
        title: 'Executive Administration Block',
        description: 'The top-floor administrative center hosting executive boardrooms, Vice Chancellor\'s chambers, and finance office.',
        icon: 'buildings',
        image: './Assets/campus-hero.png',
        pan: 0,
        coordinates: { lat: 2.0469, lng: 45.3442 },
        directions: 'Take the elevator directly to the fourth floor. Access is restricted to visitors with appointments.',
        routeSteps: [
            'Take the elevator to the fourth floor.',
            'Proceed to the executive secretary reception desk.',
            'Enter the boardroom or offices on approval.'
        ],
        facility: 'Administration',
        floor: '4',
        hotspots: [
            { left: '15%', top: '50%', targetId: 'hod-offices', label: 'Stairs down to Third Floor' },
            { left: '50%', top: '65%', targetId: 'digital-library', label: 'Walk to Digital Library & Innovation Hub' }
        ]
    },
    {
        id: 'hostels',
        title: 'Student Hostels & Residential Zone',
        description: 'Comfortable on-campus student accommodation blocks located on the adjacent campus grounds.',
        icon: 'bed',
        image: './Assets/hostel.png',
        pan: 5,
        coordinates: { lat: 2.0445, lng: 45.3450 },
        directions: 'Located outside the main building academic block, walking west across the recreation fields.',
        routeSteps: [
            'Exit the main entrance lobby.',
            'Cross the main courtyard and athletics field.',
            'Arrive at the residential halls entrance.'
        ],
        facility: 'Accommodation & Classes',
        floor: 'grounds',
        hotspots: [
            { left: '85%', top: '60%', targetId: 'main-gate', label: 'Enter Main Academic Building' }
        ]
    }
];

// Seed/Update Locations
const storedLocs = localStorage.getItem('eau_locations');
if (!storedLocs) {
    localStorage.setItem('eau_locations', JSON.stringify(initialLocations));
} else {
    try {
        const parsed = JSON.parse(storedLocs);
        // Automatically overwrite/update if locations count is smaller or missing classrooms-f1/f2/hod/lecturer
        if (parsed.length < initialLocations.length || !parsed.some(l => l.id === 'hod-offices')) {
            localStorage.setItem('eau_locations', JSON.stringify(initialLocations));
        }
    } catch(e) {
        localStorage.setItem('eau_locations', JSON.stringify(initialLocations));
    }
}

const getTourLocations = () => JSON.parse(localStorage.getItem('eau_locations'));

const getSearchMatches = (query) => {
    if (!query) return [];
    const needle = query.toLowerCase();
    return getTourLocations().filter(loc => {
        return [`${loc.title} ${loc.description} ${loc.facility || ''}`.toLowerCase(), loc.id].some(value => value.includes(needle));
    });
};

// Seed Users Database
const defaultUsers = [
    {
        name: "EAU Administrator",
        email: "admin@eau.edu.so",
        password: "admin",
        role: "admin",
        isActive: true
    },
    {
        name: "EAU Media Manager",
        email: "manager@eau.edu.so",
        password: "manager",
        role: "manager",
        isActive: true
    },
    {
        name: "EAU Student",
        email: "student@eau.edu.so",
        password: "student",
        role: "student",
        isActive: true
    }
];

if (!localStorage.getItem('eau_users')) {
    localStorage.setItem('eau_users', JSON.stringify(defaultUsers));
}

// Seed Audit Logs
const defaultLogs = [
    { action: "System initialized with database templates", user: "system@eau.edu.so", timestamp: "2026-06-05 08:00" },
    { action: "Location Library metadata updated", user: "manager@eau.edu.so", timestamp: "2026-06-05 09:30" },
    { action: "Administrator database synchronized", user: "admin@eau.edu.so", timestamp: "2026-06-06 11:24" }
];

if (!localStorage.getItem('eau_logs')) {
    localStorage.setItem('eau_logs', JSON.stringify(defaultLogs));
}

// Seed Feedback
const defaultFeedback = [
    {
        name: "Ahmed Ali",
        role: "student",
        rating: 5,
        comment: "Excellent virtual tour! The 360-degree pan works beautifully. Makes me excited to join EAU this semester.",
        date: "2026-06-05 10:15"
    },
    {
        name: "Maryan Omar",
        role: "student",
        rating: 4,
        comment: "The campus looks neat. I'd love to see the library in more detail in the next update.",
        date: "2026-06-06 14:30"
    }
];

if (!localStorage.getItem('eau_feedback')) {
    localStorage.setItem('eau_feedback', JSON.stringify(defaultFeedback));
}

// Seed Uploaded Media
if (!localStorage.getItem('eau_uploaded_media')) {
    localStorage.setItem('eau_uploaded_media', JSON.stringify([]));
}

// --- Helper Utilities ---
function showToast(message, type = 'info') {
    let toast = document.getElementById('toast-container');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-container';
        document.body.appendChild(toast);
    }
    toast.className = `toast-notification toast-${type}`;
    
    let iconClass = 'ph ph-info';
    if (type === 'success') iconClass = 'ph ph-check-circle';
    if (type === 'error') iconClass = 'ph ph-warning-circle';
    
    toast.innerHTML = `
        <i class="${iconClass}"></i>
        <div class="toast-content">${message}</div>
    `;
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Clear auto-hide timeout
    if (toast.timeoutId) clearTimeout(toast.timeoutId);
    
    toast.timeoutId = setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

function logSystemActivity(action, userEmail) {
    let logs = JSON.parse(localStorage.getItem('eau_logs')) || [];
    const now = new Date();
    const timestamp = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    logs.unshift({
        action: action,
        user: userEmail,
        timestamp: timestamp
    });
    if (logs.length > 50) logs.pop();
    localStorage.setItem('eau_logs', JSON.stringify(logs));
}

function isLocationBookmarked(locationId) {
    if (!state.isAuthenticated || !state.user.email) return false;
    const bookmarks = JSON.parse(localStorage.getItem('eau_bookmarks_' + state.user.email)) || [];
    return bookmarks.includes(locationId);
}

function toggleBookmark(locationId) {
    if (!state.isAuthenticated) {
        showToast('Please sign in to bookmark locations.', 'info');
        window.location.hash = '#/auth';
        return;
    }
    const storageKey = 'eau_bookmarks_' + state.user.email;
    let bookmarks = JSON.parse(localStorage.getItem(storageKey)) || [];
    const index = bookmarks.indexOf(locationId);
    if (index > -1) {
        bookmarks.splice(index, 1);
        showToast('Bookmark removed', 'info');
    } else {
        bookmarks.push(locationId);
        showToast('Location bookmarked!', 'success');
    }
    localStorage.setItem(storageKey, JSON.stringify(bookmarks));
    render();
}

// --- State Management ---
let state = {
    currentRoute: window.location.hash || '#/',
    currentLocationId: 'main-gate',
    dashboardRole: 'student', // admin, manager, student
    isDragging: false,
    startX: 0,
    currentPan: 0,
    searchQuery: '',
    searchResultIndex: 0,
    isAuthenticated: localStorage.getItem('eau_auth') === 'true',
    authMode: 'signin', // signin, signup
    user: JSON.parse(localStorage.getItem('eau_user')) || { name: 'Student', email: '', role: 'student' },
    activeSubView: null, // active modal subview
    tempFeedbackRating: 5, // Default rating for feedback form
    selectedFloor: 'all', // Floor filter: 'all', '1', '2', '3', '4', 'grounds'
    currentTheme: localStorage.getItem('eau_theme') || 'slate', // slate, midnight, emerald
    isNarrating: false // Voice guide status
};

// Initialize Theme Class
document.body.className = `theme-${state.currentTheme}`;

function applyTheme(themeName) {
    document.body.className = `theme-${themeName}`;
    state.currentTheme = themeName;
    localStorage.setItem('eau_theme', themeName);
}

// Floor Selection Manager
function selectFloor(floorId) {
    state.selectedFloor = floorId;
    state.searchQuery = ''; // Clear search when switching floors
    
    if (floorId !== 'all') {
        const floorLocs = getTourLocations().filter(loc => loc.floor === floorId);
        if (floorLocs.length > 0) {
            state.currentLocationId = floorLocs[0].id;
            state.currentPan = 0;
            stopSpeaking(); // Stop narrator when switching locations
        }
    }
    render();
}

// Speech Synthesis Guide Manager
let currentUtterance = null;

function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop any ongoing speech
        
        if (state.isNarrating) {
            state.isNarrating = false;
            render();
            return;
        }

        state.isNarrating = true;
        render();

        currentUtterance = new SpeechSynthesisUtterance(text);
        
        currentUtterance.onend = () => {
            state.isNarrating = false;
            render();
        };

        currentUtterance.onerror = () => {
            state.isNarrating = false;
            render();
        };

        window.speechSynthesis.speak(currentUtterance);
    } else {
        showToast('Text-to-speech is not supported in this browser.', 'error');
    }
}

function stopSpeaking() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    state.isNarrating = false;
    render();
}

// --- View Templates ---

const NavbarTemplate = () => {
    const portalLink = state.isAuthenticated ? '#/dashboard' : '#/auth';
    const portalLabel = state.isAuthenticated ? 'Dashboard' : 'Portal';
    
    return `
        <nav class="navbar" id="main-nav">
            <div class="container nav-container">
                <a href="#/" class="logo">
                    <i class="ph ph-graduation-cap"></i>
                    East Africa <span>University</span>
                </a>
                <div class="nav-links">
                    <a href="#/" class="nav-link">Home</a>
                    <a href="#/tour" class="nav-link">Virtual Tour</a>
                    <a href="#/search" class="nav-link">Facility Search</a>
                    <a href="${portalLink}" class="nav-link">${portalLabel}</a>
                    ${state.isAuthenticated ? `
                        <button class="nav-logout-btn" id="nav-logout-btn" title="Sign Out">
                            <i class="ph ph-sign-out"></i> Sign Out
                        </button>
                    ` : ''}
                    <div class="theme-selector-container" title="Choose Theme">
                        <button class="theme-dot slate ${state.currentTheme === 'slate' ? 'active' : ''}" data-theme="slate" title="Slate Horizon"></button>
                        <button class="theme-dot midnight ${state.currentTheme === 'midnight' ? 'active' : ''}" data-theme="midnight" title="Midnight Cyber"></button>
                        <button class="theme-dot emerald ${state.currentTheme === 'emerald' ? 'active' : ''}" data-theme="emerald" title="Emerald Scholar"></button>
                    </div>
                </div>
            </div>
        </nav>
    `;
};

const LandingPageTemplate = () => `
    ${NavbarTemplate()}
    <section class="hero-section">
        <div class="hero-bg"></div>
        <div class="container relative z-10">
            <div class="hero-content">
                <span class="badge">EAU Digital Experience</span>
                <h1 class="hero-title">Discover Your Future Campus.</h1>
                <p class="hero-description">
                    Explore East Africa University from anywhere in the world. Our interactive virtual tour provides a comprehensive look at our academic facilities, libraries, and student life.
                </p>
                <div class="flex gap-4">
                    <a href="#/tour" class="btn btn-primary">
                        <i class="ph ph-compass"></i> Start Virtual Tour
                    </a>
                    <a href="#/auth" class="btn btn-secondary">
                        <i class="ph ph-sign-in"></i> Access Portal
                    </a>
                </div>
                
                <div class="hero-stats">
                    <div class="stat-item">
                        <h3>15+</h3>
                        <p>Academic Departments</p>
                    </div>
                    <div class="stat-item">
                        <h3>360°</h3>
                        <p>Campus Views</p>
                    </div>
                    <div class="stat-item">
                        <h3>24/7</h3>
                        <p>Remote Access</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;

const AuthTemplate = () => {
    const isSignIn = state.authMode === 'signin';
    
    return `
        ${NavbarTemplate()}
        <div class="auth-layout fade-in">
            <div class="auth-container glass-panel">
                <div class="auth-header">
                    <h2>${isSignIn ? 'Welcome Back' : 'Create Account'}</h2>
                    <p>${isSignIn ? 'Sign in to access your dashboard' : 'Join the EAU digital experience'}</p>
                </div>
                
                <form class="auth-form" id="auth-form">
                    ${!isSignIn ? `
                    <div class="form-group">
                        <label for="name">Full Name</label>
                        <div class="input-wrapper">
                            <i class="ph ph-user"></i>
                            <input type="text" id="name" placeholder="John Doe" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="role">Account Role</label>
                        <div class="input-wrapper">
                            <i class="ph ph-shield"></i>
                            <select id="role" required>
                                <option value="student">Student / Visitor</option>
                                <option value="manager">Content Manager</option>
                                <option value="admin">Administrator</option>
                            </select>
                            <i class="ph ph-caret-down select-arrow"></i>
                        </div>
                    </div>
                    ` : ''}
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <div class="input-wrapper">
                            <i class="ph ph-envelope"></i>
                            <input type="email" id="email" placeholder="student@eau.edu.so" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <div class="input-wrapper">
                            <i class="ph ph-lock"></i>
                            <input type="password" id="password" placeholder="••••••••" required>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary auth-submit-btn" style="width: 100%; margin-top: 1rem;">
                        ${isSignIn ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>
                
                <div class="auth-toggle" style="margin-top: 1.5rem; text-align: center;">
                    ${isSignIn ? 
                        `Don't have an account? <button type="button" class="text-btn toggle-auth-mode" data-mode="signup">Sign up</button>` : 
                        `Already have an account? <button type="button" class="text-btn toggle-auth-mode" data-mode="signin">Sign in</button>`
                    }
                </div>
            </div>
        </div>
    `;
};

const VirtualTourTemplate = () => {
    const locationsList = getTourLocations();
    const searchResults = getSearchMatches(state.searchQuery);
    
    // Apply floor filtering
    const floorFilteredLocations = state.selectedFloor === 'all' 
        ? locationsList 
        : locationsList.filter(loc => loc.floor === state.selectedFloor);
        
    const displayedLocations = state.searchQuery ? searchResults : floorFilteredLocations;
    
    const activeLocation = searchResults.length
        ? searchResults[state.searchResultIndex] || searchResults[0]
        : locationsList.find(loc => loc.id === state.currentLocationId) || locationsList[0];
        
    const mapBounds = activeLocation.coordinates ? {
        minLng: activeLocation.coordinates.lng - 0.01,
        minLat: activeLocation.coordinates.lat - 0.01,
        maxLng: activeLocation.coordinates.lng + 0.01,
        maxLat: activeLocation.coordinates.lat + 0.01
    } : null;
    const searchMapUrl = mapBounds ?
        `https://www.openstreetmap.org/export/embed.html?bbox=${mapBounds.minLng},${mapBounds.minLat},${mapBounds.maxLng},${mapBounds.maxLat}&layer=mapnik&marker=${activeLocation.coordinates.lat},${activeLocation.coordinates.lng}` : '';
    
    return `
        ${NavbarTemplate()}
        <div class="tour-layout fade-in">
            <!-- Sidebar -->
            <aside class="tour-sidebar">
                <div class="sidebar-header">
                    <h2><i class="ph ph-map-pin"></i> Campus Locations</h2>
                </div>
                <div class="facility-search">
                    <form id="facility-search-form" class="search-form">
                        <input id="facility-search-input" type="search" placeholder="Search facilities: library, lab, hostel..." value="${state.searchQuery}">
                        <button type="submit" class="btn btn-primary search-btn"><i class="ph ph-magnifying-glass"></i> Search</button>
                        <button type="button" class="btn btn-secondary clear-search-btn" id="clear-facility-search-btn">Clear</button>
                    </form>
                    <div class="floor-selector-grid">
                        <button class="floor-btn ${state.selectedFloor === 'all' ? 'active' : ''}" data-floor="all">All</button>
                        <button class="floor-btn ${state.selectedFloor === '1' ? 'active' : ''}" data-floor="1">F1</button>
                        <button class="floor-btn ${state.selectedFloor === '2' ? 'active' : ''}" data-floor="2">F2</button>
                        <button class="floor-btn ${state.selectedFloor === '3' ? 'active' : ''}" data-floor="3">F3</button>
                        <button class="floor-btn ${state.selectedFloor === '4' ? 'active' : ''}" data-floor="4">F4</button>
                        <button class="floor-btn ${state.selectedFloor === 'grounds' ? 'active' : ''}" data-floor="grounds">Grounds</button>
                    </div>
                    <div class="search-status">
                        ${state.searchQuery ? `Showing ${searchResults.length} result${searchResults.length === 1 ? '' : 's'} for "${state.searchQuery}"` : `Exploring ${state.selectedFloor === 'all' ? 'all floors' : state.selectedFloor === 'grounds' ? 'campus grounds' : `floor ${state.selectedFloor}`}.`}
                    </div>
                </div>
                <div class="location-list">
                    ${displayedLocations.length === 0 ? `
                        <div style="text-align:center; padding: 2rem; color: var(--text-secondary); font-size: 0.9rem;">
                            No locations found on this floor.
                        </div>
                    ` : displayedLocations.map(loc => `
                        <button class="location-item ${loc.id === activeLocation.id ? 'active' : ''}" data-id="${loc.id}">
                            <div class="location-icon">
                                <i class="ph ph-${loc.icon}"></i>
                            </div>
                            <div class="location-info text-left" style="flex: 1; min-width: 0;">
                                <div class="flex items-center justify-between" style="width:100%; gap: 0.5rem;">
                                    <h4 style="margin:0; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; flex:1;">${loc.title}</h4>
                                    <span class="floor-badge">${loc.floor === 'grounds' ? 'G' : `F${loc.floor}`}</span>
                                </div>
                                <p style="margin-top: 0.15rem; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${loc.description}</p>
                            </div>
                        </button>
                    `).join('')}
                </div>
            </aside>
            
            <!-- Interactive Viewer -->
            <main class="tour-viewer" id="tour-viewer-container">
                <img src="${activeLocation.image}" alt="${activeLocation.title}" class="viewer-image" id="viewer-img" style="transform: scale(1.1) translateX(${state.currentPan}px);" draggable="false">
                
                <!-- Floating Navigational Hotspots -->
                ${(activeLocation.hotspots || []).map(hs => `
                    <div class="hotspot" style="left: ${hs.left}; top: ${hs.top};" data-target="${hs.targetId}">
                        <div class="hotspot-pulse"></div>
                        <i class="ph ph-compass"></i>
                        <span class="hotspot-tooltip">${hs.label}</span>
                    </div>
                `).join('')}
                
                <div class="viewer-overlay glass-panel location-title-glass">
                    <div class="flex items-center gap-3 justify-center mb-1">
                        <h2>${activeLocation.title}</h2>
                        <span class="floor-badge font-mono" style="font-size: 0.75rem; padding: 0.25rem 0.5rem;">${activeLocation.floor === 'grounds' ? 'Campus Grounds' : `Floor ${activeLocation.floor}`}</span>
                    </div>
                    <p>${activeLocation.description}</p>
                    
                    ${state.isNarrating ? `
                        <div class="sound-wave flex items-center justify-center gap-1 mt-3">
                            <span class="stroke"></span>
                            <span class="stroke"></span>
                            <span class="stroke"></span>
                            <span class="stroke"></span>
                            <span class="stroke"></span>
                        </div>
                    ` : ''}
                </div>
                
                ${state.searchQuery ? `
                    <section class="search-results-panel glass-panel">
                        ${searchResults.length ? `
                            <div class="search-summary">
                                <span class="facility-label">${activeLocation.facility || 'Facility'}</span>
                                <h3>${activeLocation.title}</h3>
                                <p>${activeLocation.directions || 'Follow campus signage to reach this facility.'}</p>
                            </div>
                            <div class="media-nav">
                                <button class="btn btn-secondary small" id="prev-result-btn" ${searchResults.length <= 1 ? 'disabled' : ''}><i class="ph ph-caret-left"></i></button>
                                <span>${searchResults.length > 1 ? `${state.searchResultIndex + 1} of ${searchResults.length}` : '1 of 1'}</span>
                                <button class="btn btn-secondary small" id="next-result-btn" ${searchResults.length <= 1 ? 'disabled' : ''}><i class="ph ph-caret-right"></i></button>
                            </div>
                            <div class="search-map-grid">
                                <div class="search-details">
                                    <h4>Campus Directions</h4>
                                    <p>${activeLocation.directions}</p>
                                    ${activeLocation.coordinates ? `<a href="https://www.openstreetmap.org/?mlat=${activeLocation.coordinates.lat}&mlon=${activeLocation.coordinates.lng}#map=18/${activeLocation.coordinates.lat}/${activeLocation.coordinates.lng}" target="_blank" class="btn btn-primary">Open full route</a>` : ''}
                                </div>
                                ${searchMapUrl ? `<iframe class="search-map-frame" src="${searchMapUrl}" loading="lazy" title="Map for ${activeLocation.title}"></iframe>` : ''}
                            </div>
                        ` : `
                            <div class="no-results-panel">
                                <h3>No matching facility found.</h3>
                                <p>Try another term such as "library", "lab", or "hostel".</p>
                            </div>
                        `}
                    </section>
                ` : ''}
                
                <div class="viewer-controls">
                    <button class="control-btn toggle-voice-btn" data-text="${activeLocation.title}. ${activeLocation.description}" title="${state.isNarrating ? 'Stop Voice Guide' : 'Listen Voice Guide'}">
                        <i class="ph ph-speaker-high${state.isNarrating ? '-fill' : ''}" style="${state.isNarrating ? 'color: var(--accent-color);' : ''}"></i>
                    </button>
                    <button class="control-btn toggle-bookmark-btn" data-id="${activeLocation.id}" title="${isLocationBookmarked(activeLocation.id) ? 'Remove Bookmark' : 'Bookmark Location'}">
                        <i class="ph ph-bookmark${isLocationBookmarked(activeLocation.id) ? '-fill' : ''}" style="${isLocationBookmarked(activeLocation.id) ? 'color: var(--accent-color);' : ''}"></i>
                    </button>
                    <button class="control-btn pan-left-btn" title="Pan Left"><i class="ph ph-arrow-left"></i></button>
                    <button class="control-btn pan-right-btn" title="Pan Right"><i class="ph ph-arrow-right"></i></button>
                    <button class="control-btn" title="View Map"><i class="ph ph-map"></i></button>
                </div>
            </main>
        </div>
    `;
};

const SearchTemplate = () => {
    const locationsList = getTourLocations();
    const searchResults = getSearchMatches(state.searchQuery);
    const activeLocation = searchResults.length
        ? searchResults[state.searchResultIndex] || searchResults[0]
        : locationsList.find(loc => loc.id === state.currentLocationId) || locationsList[0];
    const mapUrl = activeLocation.coordinates
        ? `https://www.openstreetmap.org/export/embed.html?bbox=${activeLocation.coordinates.lng - 0.005},${activeLocation.coordinates.lat - 0.005},${activeLocation.coordinates.lng + 0.005},${activeLocation.coordinates.lat + 0.005}&layer=mapnik&marker=${activeLocation.coordinates.lat},${activeLocation.coordinates.lng}`
        : '';

    return `
        ${NavbarTemplate()}
        <div class="search-page fade-in">
            <section class="search-hero glass-panel">
                <div class="container">
                    <div class="search-hero-content">
                        <div>
                            <span class="badge">Facility Search</span>
                            <h1>Find University Facilities and Campus Directions</h1>
                            <p>Search for libraries, labs, hostels, auditoriums, and more to view directions and campus navigation steps.</p>
                        </div>
                    </div>
                    <div class="facility-search">
                        <form id="facility-search-form" class="search-form">
                            <input id="facility-search-input" type="search" placeholder="Search facilities by name, campus role, or library" value="${state.searchQuery}">
                            <button type="submit" class="btn btn-primary search-btn"><i class="ph ph-magnifying-glass"></i> Search</button>
                            <button type="button" class="btn btn-secondary clear-search-btn" id="clear-facility-search-btn">Clear</button>
                        </form>
                        <div class="search-status">
                            ${state.searchQuery ? `Showing ${searchResults.length} result${searchResults.length === 1 ? '' : 's'} for "${state.searchQuery}"` : 'Enter a facility name to start your campus search.'}
                        </div>
                    </div>
                </div>
            </section>

            <section class="search-results-section container">
                <div class="search-results-list">
                    ${searchResults.length ? searchResults.map((loc, index) => `
                        <button class="search-result-item ${loc.id === activeLocation.id ? 'active' : ''}" data-id="${loc.id}" data-index="${index}">
                            <div>
                                <h3>${loc.title}</h3>
                                <p>${loc.description}</p>
                                <span class="facility-label">${loc.facility || 'Facility'}</span>
                            </div>
                            <div class="result-meta">
                                <span>${loc.routeSteps ? loc.routeSteps.length : 1} step route</span>
                                <i class="ph ph-arrow-right"></i>
                            </div>
                        </button>
                    `).join('') : `
                        <div class="no-results-panel">
                            <h3>No facility matches were found.</h3>
                            <p>Try broader terms such as "library", "lab", "hostel", or "auditorium".</p>
                        </div>
                    `}
                </div>

                <div class="search-preview-panel glass-panel">
                    <div class="preview-header">
                        <div>
                            <span class="facility-label">${activeLocation.facility || 'Facility'}</span>
                            <h2>${activeLocation.title}</h2>
                        </div>
                        <a href="#/tour" class="btn btn-primary">Open Tour View</a>
                    </div>
                    <p>${activeLocation.description}</p>
                    <div class="route-details">
                        <h4>Route Steps</h4>
                        <ol class="route-step-list">
                            ${activeLocation.routeSteps ? activeLocation.routeSteps.map(step => `<li>${step}</li>`).join('') : `<li>${activeLocation.directions || 'Follow campus signage to reach this location.'}</li>`}
                        </ol>
                    </div>
                    ${mapUrl ? `<iframe class="search-map-frame" src="${mapUrl}" loading="lazy" title="Map for ${activeLocation.title}"></iframe>` : ''}
                    ${activeLocation.coordinates ? `<a href="https://www.openstreetmap.org/?mlat=${activeLocation.coordinates.lat}&mlon=${activeLocation.coordinates.lng}#map=18/${activeLocation.coordinates.lat}/${activeLocation.coordinates.lng}" target="_blank" class="btn btn-secondary" style="margin-top: 1rem;">Open Full Map</a>` : ''}
                </div>
            </section>
        </div>
    `;
};

const DashboardTemplate = () => {
    // Sync dashboard role with user role
    const userRole = state.user.role || 'student';
    state.dashboardRole = userRole;

    let content = '';
    let roleLabel = '';
    
    if (state.dashboardRole === 'admin') {
        roleLabel = 'Administrator';
        content = `
            <div class="dashboard-grid fade-in">
                <div class="dashboard-card">
                    <div class="card-header">
                        <div class="card-icon"><i class="ph ph-users"></i></div>
                        <h3>User Management</h3>
                    </div>
                    <p class="mb-4">Manage system administrators, staff, and student accounts.</p>
                    <button class="btn btn-secondary open-subview-btn" data-subview="manage-users" style="width: 100%">Manage Users</button>
                </div>
                <div class="dashboard-card">
                    <div class="card-header">
                        <div class="card-icon"><i class="ph ph-shield-check"></i></div>
                        <h3>System Security</h3>
                    </div>
                    <p class="mb-4">Monitor access logs and configure security protocols.</p>
                    <button class="btn btn-secondary open-subview-btn" data-subview="system-logs" style="width: 100%">View Logs</button>
                </div>
            </div>
        `;
    } else if (state.dashboardRole === 'manager') {
        roleLabel = 'Content Manager';
        content = `
            <div class="dashboard-grid fade-in">
                <div class="dashboard-card">
                    <div class="card-header">
                        <div class="card-icon"><i class="ph ph-image"></i></div>
                        <h3>Upload Media</h3>
                    </div>
                    <p class="mb-4">Upload new 360 images, videos, and standard campus photos.</p>
                    <button class="btn btn-primary open-subview-btn" data-subview="upload-media" style="width: 100%"><i class="ph ph-upload"></i> Upload Files</button>
                </div>
                <div class="dashboard-card">
                    <div class="card-header">
                        <div class="card-icon"><i class="ph ph-map-pin-line"></i></div>
                        <h3>Edit Locations</h3>
                    </div>
                    <p class="mb-4">Update descriptions and metadata for campus facilities.</p>
                    <button class="btn btn-secondary open-subview-btn" data-subview="edit-locations" style="width: 100%">Manage Locations</button>
                </div>
            </div>
        `;
    } else {
        roleLabel = 'Student / Visitor';
        content = `
            <div class="dashboard-grid fade-in">
                <div class="dashboard-card">
                    <div class="card-header">
                        <div class="card-icon"><i class="ph ph-bookmark"></i></div>
                        <h3>Saved Locations</h3>
                    </div>
                    <p class="mb-4">View areas of the campus you have bookmarked.</p>
                    <button class="btn btn-secondary open-subview-btn" data-subview="saved-locations" style="width: 100%">View Saved</button>
                </div>
                <div class="dashboard-card">
                    <div class="card-header">
                        <div class="card-icon"><i class="ph ph-chat-circle-text"></i></div>
                        <h3>Feedback</h3>
                    </div>
                    <p class="mb-4">Provide feedback on the virtual tour experience.</p>
                    <button class="btn btn-primary open-subview-btn" data-subview="submit-feedback" style="width: 100%">Submit Feedback</button>
                </div>
            </div>
        `;
    }

    let subviewModal = '';
    if (state.activeSubView) {
        subviewModal = renderSubViewModal(state.activeSubView);
    }

    return `
        ${NavbarTemplate()}
        <div class="container dashboard-layout">
            <div class="dashboard-header fade-in">
                <div class="flex justify-between items-center mb-4">
                    <div>
                        <h1 class="hero-title" style="font-size: 3rem; margin-bottom: 0;">Welcome, ${state.user.name.split(' ')[0]}!</h1>
                        <span class="role-badge ${state.dashboardRole}" style="margin-top: 0.5rem; padding: 0.35rem 0.85rem; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.4rem;">
                            <i class="ph ph-${state.dashboardRole === 'admin' ? 'shield-star' : state.dashboardRole === 'manager' ? 'pencil-circle' : 'student'}"></i>
                            ${roleLabel}
                        </span>
                    </div>
                    <button class="btn btn-secondary" id="logout-btn"><i class="ph ph-sign-out"></i> Sign Out</button>
                </div>
                <p class="text-secondary mb-8">Access your personalized dashboard based on your role.</p>
            </div>
            
            ${content}
        </div>
        ${subviewModal}
    `;
};

function renderSubViewModal(subview) {
    let title = '';
    let description = '';
    let body = '';
    const tourLocations = getTourLocations();

    if (subview === 'manage-users') {
        title = 'User Account Management';
        description = 'Administrate registered users, edit account roles, and activate or deactivate access.';
        
        const usersList = JSON.parse(localStorage.getItem('eau_users')) || [];
        
        body = `
            <div class="flex-col gap-6">
                <!-- Create User Form -->
                <div class="glass-panel" style="padding: 1.5rem; margin-bottom: 1.5rem;">
                    <h4 class="mb-4"><i class="ph ph-user-plus" style="color: var(--accent-color); margin-right: 0.5rem;"></i> Create New Account</h4>
                    <form id="create-user-form" class="flex-col gap-4">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="new-name">Full Name</label>
                                <div class="input-wrapper">
                                    <i class="ph ph-user"></i>
                                    <input type="text" id="new-name" placeholder="Alice Smith" required>
                                </div>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="new-email">Email Address</label>
                                <div class="input-wrapper">
                                    <i class="ph ph-envelope"></i>
                                    <input type="email" id="new-email" placeholder="alice@eau.edu.so" required>
                                </div>
                            </div>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="new-password">Password</label>
                                <div class="input-wrapper">
                                    <i class="ph ph-lock"></i>
                                    <input type="password" id="new-password" placeholder="••••••••" required>
                                </div>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="new-role">System Role</label>
                                <div class="input-wrapper">
                                    <i class="ph ph-shield"></i>
                                    <select id="new-role" required>
                                        <option value="student">Student / Visitor</option>
                                        <option value="manager">Content Manager</option>
                                        <option value="admin">Administrator</option>
                                    </select>
                                    <i class="ph ph-caret-down select-arrow"></i>
                                </div>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="align-self: flex-start; margin-top: 1.25rem;">
                            <i class="ph ph-plus-circle"></i> Add User
                        </button>
                    </form>
                </div>
                
                <!-- Users Table -->
                <div class="table-wrapper">
                    <table class="custom-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${usersList.map(u => `
                                <tr>
                                    <td style="font-weight: 600;">${u.name}</td>
                                    <td>${u.email}</td>
                                    <td><span class="role-badge ${u.role}">${u.role}</span></td>
                                    <td>
                                        <span class="status-badge ${u.isActive !== false ? 'active' : 'inactive'}">
                                            ${u.isActive !== false ? 'Active' : 'Suspended'}
                                        </span>
                                    </td>
                                    <td>
                                        <div class="action-btn-group">
                                            <button class="icon-action-btn toggle-status-btn" data-email="${u.email}" title="Toggle Activation">
                                                <i class="ph ph-power"></i>
                                            </button>
                                            <button class="icon-action-btn delete delete-user-btn" data-email="${u.email}" title="Delete User">
                                                <i class="ph ph-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } else if (subview === 'system-logs') {
        title = 'System Audit Trails';
        description = 'Review all recent access and editing history. These events track system modifications.';
        
        const logs = JSON.parse(localStorage.getItem('eau_logs')) || [];
        
        body = `
            <div class="flex-col">
                <div class="flex justify-between items-center mb-4">
                    <h4>Security Activity Logs</h4>
                    <button class="btn btn-secondary" id="clear-logs-btn" style="padding: 0.4rem 1rem; font-size: 0.875rem;">
                        <i class="ph ph-trash-simple"></i> Clear History
                    </button>
                </div>
                <div class="log-list">
                    ${logs.length === 0 ? `<p style="text-align:center; padding: 2rem; color: var(--text-secondary);">No logs captured yet.</p>` : 
                    logs.map(log => `
                        <div class="log-item">
                            <span class="log-action">
                                <i class="ph ph-${log.action.includes('created') || log.action.includes('Account') ? 'user-plus' : log.action.includes('logged') ? 'sign-in' : 'gear'}" style="color: var(--accent-color);"></i>
                                ${log.action}
                            </span>
                            <div class="flex items-center gap-4">
                                <span style="font-size: 0.85rem; color: var(--text-secondary);">${log.user}</span>
                                <span class="log-time">${log.timestamp}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (subview === 'upload-media') {
        title = 'Upload Campus Tour Media';
        description = 'Upload new panoramic scenes or photographs. Media will be assigned to a specific campus tour location.';
        
        const defaultUploadedMedia = JSON.parse(localStorage.getItem('eau_uploaded_media')) || [];
        
        body = `
            <div class="flex-col gap-4">
                <div class="form-group">
                    <label for="media-location">Target Campus Location</label>
                    <div class="input-wrapper">
                        <i class="ph ph-map-pin"></i>
                        <select id="media-location" style="padding: 0.875rem 1.5rem 0.875rem 3rem;">
                            ${tourLocations.map(loc => `<option value="${loc.id}">${loc.title}</option>`).join('')}
                        </select>
                        <i class="ph ph-caret-down select-arrow"></i>
                    </div>
                </div>
                
                <div class="upload-zone" id="drop-zone">
                    <i class="ph ph-cloud-arrow-up"></i>
                    <h4>Drag & Drop tour images here</h4>
                    <p>Supports panoramic 360° or standard images (.png, .jpg, .webp up to 10MB)</p>
                    <input type="file" id="media-file-input" style="display: none;" accept="image/*">
                    <button type="button" class="btn btn-secondary mt-4" id="select-media-file-btn">Browse files</button>
                </div>
                
                <h4>Recently Uploaded Files</h4>
                <div class="uploaded-preview-list" id="upload-preview-list">
                    ${defaultUploadedMedia.length === 0 ? 
                    `<p style="grid-column: 1/-1; text-align:center; padding: 2rem; color: var(--text-secondary); width: 100%;">No custom media uploaded yet.</p>` :
                    defaultUploadedMedia.map(m => `
                        <div class="uploaded-preview-item" title="${m.name}">
                            <img src="${m.url}" alt="${m.name}">
                            <button class="icon-action-btn delete delete-upload-btn" data-id="${m.id}" title="Delete Uploaded Content">
                                <i class="ph ph-trash"></i>
                            </button>
                            <div class="uploaded-preview-label">${m.name}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (subview === 'edit-locations') {
        title = 'Manage Tour Locations';
        description = 'Edit titles, descriptions, and icon markers that display during the campus virtual tour.';
        
        body = `
            <div class="flex-col">
                <div class="table-wrapper">
                    <table class="custom-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Location Title</th>
                                <th>Icon</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tourLocations.map(loc => `
                                <tr id="loc-row-${loc.id}">
                                    <td><code>${loc.id}</code></td>
                                    <td style="font-weight:600;" class="loc-title-cell">${loc.title}</td>
                                    <td><i class="ph ph-${loc.icon}" style="color:var(--accent-color); font-size:1.15rem; vertical-align: middle; margin-right:0.3rem;"></i> <code style="font-size:0.8rem;">${loc.icon}</code></td>
                                    <td style="font-size:0.875rem; color:var(--text-secondary); max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" class="loc-desc-cell">${loc.description}</td>
                                    <td>
                                        <button class="icon-action-btn edit-location-btn" data-id="${loc.id}" title="Edit Info">
                                            <i class="ph ph-pencil-simple"></i>
                                        </button>
                                    </td>
                                </tr>
                                <tr id="loc-edit-row-${loc.id}" style="display:none; background: rgba(26, 75, 130, 0.15);">
                                    <td colspan="5">
                                        <form class="edit-location-form flex-col gap-4" data-id="${loc.id}" style="padding:1rem;">
                                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem; margin-bottom: 1rem;">
                                                <div class="form-group" style="margin-bottom:0;">
                                                    <label>Location Title</label>
                                                    <div class="input-wrapper">
                                                        <i class="ph ph-map-pin"></i>
                                                        <input type="text" class="edit-loc-title" value="${loc.title}" required>
                                                    </div>
                                                </div>
                                                <div class="form-group" style="margin-bottom:0;">
                                                    <label>Icon Identifier (Phosphor Class)</label>
                                                    <div class="input-wrapper">
                                                        <i class="ph ph-cube"></i>
                                                        <input type="text" class="edit-loc-icon" value="${loc.icon}" required>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="form-group" style="margin-bottom:1rem;">
                                                <label>Tour Description</label>
                                                <textarea class="edit-loc-desc" rows="3" style="width:100%; padding:0.875rem; background:rgba(15,23,42,0.5); border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:#fff; font-family:var(--font-body); font-size:0.95rem; resize:vertical;" required>${loc.description}</textarea>
                                            </div>
                                            <div class="flex gap-2">
                                                <button type="submit" class="btn btn-primary" style="padding:0.5rem 1.25rem; font-size:0.9rem;">Save Changes</button>
                                                <button type="button" class="btn btn-secondary cancel-edit-loc-btn" data-id="${loc.id}" style="padding:0.5rem 1.25rem; font-size:0.9rem;">Cancel</button>
                                            </div>
                                        </form>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } else if (subview === 'saved-locations') {
        title = 'Your Bookmarks';
        description = 'Your personalized collection of bookmarked locations. Click to travel directly to the virtual tour scene.';
        
        const bookmarks = JSON.parse(localStorage.getItem('eau_bookmarks_' + state.user.email)) || [];
        const savedLocs = tourLocations.filter(loc => bookmarks.includes(loc.id));
        
        body = `
            <div class="flex-col">
                ${savedLocs.length === 0 ? 
                `<div style="text-align:center; padding: 3rem 1rem; color: var(--text-secondary);">
                    <i class="ph ph-bookmark" style="font-size: 3.5rem; color: var(--text-secondary); opacity: 0.3; margin-bottom: 1rem; display: block;"></i>
                    <p>You haven't bookmarked any locations yet.</p>
                    <a href="#/tour" class="btn btn-secondary mt-4" style="font-size: 0.9rem;">Explore Campus</a>
                 </div>` : `
                <div class="saved-locations-grid">
                    ${savedLocs.map(loc => `
                        <div class="saved-location-card">
                            <div>
                                <div class="flex items-center gap-3 mb-2">
                                    <div class="location-icon" style="width:34px; height:34px; font-size:1rem; flex-shrink: 0;">
                                        <i class="ph ph-${loc.icon}"></i>
                                    </div>
                                    <h4 style="margin:0;">${loc.title}</h4>
                                </div>
                                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4; margin-bottom: 1.25rem;">
                                    ${loc.description.substring(0, 75)}...
                                </p>
                            </div>
                            <div class="flex justify-between items-center" style="margin-top: 1rem;">
                                <a href="#/tour" class="btn btn-primary go-to-tour-loc-btn" data-id="${loc.id}" style="padding: 0.4rem 0.85rem; font-size: 0.8rem; font-weight: 500;">
                                    <i class="ph ph-compass"></i> Visit
                                </a>
                                <button class="icon-action-btn delete remove-bookmark-btn" data-id="${loc.id}" title="Remove Bookmark">
                                    <i class="ph ph-bookmark-simple"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                `}
            </div>
        `;
    } else if (subview === 'submit-feedback') {
        title = 'University Feedback';
        description = 'Let us know your experience of the EAU Virtual Tour. Your reviews help improve campus representation.';
        
        const feedbackList = JSON.parse(localStorage.getItem('eau_feedback')) || [];
        
        body = `
            <div style="display: grid; grid-template-columns: 1.2fr 1.5fr; gap: 2rem;">
                <!-- Submit Form -->
                <div class="glass-panel" style="padding: 1.5rem; align-self: flex-start;">
                    <h4 class="mb-4">Submit Your Feedback</h4>
                    <form id="feedback-form" class="flex-col gap-4">
                        <div class="form-group" style="margin-bottom: 1rem;">
                            <label>Rate your Experience</label>
                            <div class="star-rating" id="feedback-stars">
                                <button type="button" class="star-btn active" data-value="1"><i class="ph ph-star-fill"></i></button>
                                <button type="button" class="star-btn active" data-value="2"><i class="ph ph-star-fill"></i></button>
                                <button type="button" class="star-btn active" data-value="3"><i class="ph ph-star-fill"></i></button>
                                <button type="button" class="star-btn active" data-value="4"><i class="ph ph-star-fill"></i></button>
                                <button type="button" class="star-btn active" data-value="5"><i class="ph ph-star-fill"></i></button>
                            </div>
                        </div>
                        <div class="form-group" style="margin-bottom: 1.25rem;">
                            <label for="feedback-comment">Comments / Suggestions</label>
                            <textarea id="feedback-comment" rows="4" style="width:100%; padding:0.875rem; background:rgba(15,23,42,0.5); border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:#fff; font-family:var(--font-body); font-size:0.95rem; resize:none;" placeholder="Tell us what you liked or how we can improve..." required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width:100%; margin-top: 0.5rem;">
                            <i class="ph ph-paper-plane-right"></i> Send Feedback
                        </button>
                    </form>
                </div>
                
                <!-- Feedback List -->
                <div>
                    <h4 class="mb-4">Recent Feedback Submissions</h4>
                    <div class="feedback-card-list">
                        ${feedbackList.length === 0 ? 
                        `<p style="text-align:center; padding: 2rem; color: var(--text-secondary);">No reviews submitted yet.</p>` :
                        feedbackList.map(f => `
                            <div class="feedback-card" style="margin-bottom: 0.75rem;">
                                <div class="feedback-card-header">
                                    <div class="flex-col">
                                        <span style="font-weight: 600; font-size: 0.95rem;">${f.name}</span>
                                        <span style="font-size: 0.75rem; color: var(--text-secondary);">${f.date}</span>
                                    </div>
                                    <div class="stars-display">
                                        ${Array.from({ length: 5 }, (_, i) => `
                                            <i class="ph ph-star${i < f.rating ? '-fill' : ''}"></i>
                                        `).join('')}
                                    </div>
                                </div>
                                <p class="feedback-comment">${f.comment}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    return `
        <div class="modal-backdrop" id="subview-modal-backdrop">
            <div class="modal-content glass-panel">
                <button class="modal-close" id="close-subview-btn"><i class="ph ph-x"></i></button>
                <h2 style="font-size: 1.85rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="ph ph-${
                        subview === 'manage-users' ? 'users' : 
                        subview === 'system-logs' ? 'shield-check' : 
                        subview === 'upload-media' ? 'image' : 
                        subview === 'edit-locations' ? 'map-pin-line' : 
                        subview === 'saved-locations' ? 'bookmark' : 'chat-circle-text'
                    }" style="color:var(--accent-color);"></i> 
                    ${title}
                </h2>
                <p class="modal-title-desc">${description}</p>
                ${body}
            </div>
        </div>
    `;
}


// --- Router & Rendering ---

function render() {
    const appEl = document.getElementById('app');
    const route = state.currentRoute;
    
    if (route === '#/tour') {
        appEl.innerHTML = VirtualTourTemplate();
        setupTourInteractions();
    } else if (route === '#/search') {
        appEl.innerHTML = SearchTemplate();
        setupSearchInteractions();
    } else if (route === '#/dashboard') {
        if (!state.isAuthenticated) {
            window.location.hash = '#/auth';
            return;
        }
        appEl.innerHTML = DashboardTemplate();
        setupDashboardInteractions();
    } else if (route === '#/auth') {
        if (state.isAuthenticated) {
            window.location.hash = '#/dashboard';
            return;
        }
        appEl.innerHTML = AuthTemplate();
        setupAuthInteractions();
    } else {
        appEl.innerHTML = LandingPageTemplate();
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
    });

    // Wire up global nav logout button
    const navLogoutBtn = document.getElementById('nav-logout-btn');
    if (navLogoutBtn) {
        navLogoutBtn.addEventListener('click', () => {
            state.isAuthenticated = false;
            state.user = { name: 'Student', email: '', role: 'student' };
            state.activeSubView = null;
            localStorage.removeItem('eau_auth');
            localStorage.removeItem('eau_user');
            showToast('Successfully signed out.', 'info');
            window.location.hash = '#/auth';
        });
    }

    // Wire up theme selector dots
    const themeDots = document.querySelectorAll('.theme-dot');
    themeDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            const theme = e.currentTarget.dataset.theme;
            applyTheme(theme);
            render();
        });
    });
}

function setupTourInteractions() {
    // Location Selection
    const locationsList = getTourLocations();
    const locationBtns = document.querySelectorAll('.location-item');
    locationBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.currentLocationId = e.currentTarget.dataset.id;
            state.currentPan = 0; // Reset pan on new location
            const matches = getSearchMatches(state.searchQuery);
            if (state.searchQuery && matches.length) {
                const clickedIndex = matches.findIndex(loc => loc.id === state.currentLocationId);
                if (clickedIndex > -1) {
                    state.searchResultIndex = clickedIndex;
                }
            }
            render();
        });
    });

    const facilitySearchForm = document.getElementById('facility-search-form');
    if (facilitySearchForm) {
        facilitySearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const value = document.getElementById('facility-search-input').value.trim();
            state.searchQuery = value;
            state.searchResultIndex = 0;
            render();
        });
    }

    const clearSearchBtn = document.getElementById('clear-facility-search-btn');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            state.searchQuery = '';
            state.searchResultIndex = 0;
            render();
        });
    }

    const prevResultBtn = document.getElementById('prev-result-btn');
    const nextResultBtn = document.getElementById('next-result-btn');
    const searchResults = getSearchMatches(state.searchQuery);
    if (prevResultBtn) {
        prevResultBtn.addEventListener('click', () => {
            if (searchResults.length <= 1) return;
            state.searchResultIndex = (state.searchResultIndex - 1 + searchResults.length) % searchResults.length;
            state.currentLocationId = searchResults[state.searchResultIndex].id;
            render();
        });
    }
    if (nextResultBtn) {
        nextResultBtn.addEventListener('click', () => {
            if (searchResults.length <= 1) return;
            state.searchResultIndex = (state.searchResultIndex + 1) % searchResults.length;
            state.currentLocationId = searchResults[state.searchResultIndex].id;
            render();
        });
    }

    // Bookmark Toggle Interaction
    const bookmarkBtn = document.querySelector('.toggle-bookmark-btn');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', (e) => {
            const locId = e.currentTarget.dataset.id;
            toggleBookmark(locId);
        });
    }

    // Panning interaction (simulated 360 view)
    const viewerContainer = document.getElementById('tour-viewer-container');
    const viewerImg = document.getElementById('viewer-img');
    
    if (viewerContainer && viewerImg) {
        viewerContainer.addEventListener('mousedown', (e) => {
            // Only drag if not clicking on controls or hotspots
            if (e.target.closest('.control-btn') || e.target.closest('.hotspot')) return;
            state.isDragging = true;
            state.startX = e.pageX - state.currentPan;
            viewerImg.style.transition = 'none'; // remove transition while dragging
        });

        window.addEventListener('mouseup', () => {
            state.isDragging = false;
            if(viewerImg) viewerImg.style.transition = 'transform 0.5s ease-out';
        });

        viewerContainer.addEventListener('mousemove', (e) => {
            if (!state.isDragging) return;
            e.preventDefault();
            const x = e.pageX;
            let newPan = x - state.startX;
            const maxPan = 200; // Limit panning
            if(newPan > maxPan) newPan = maxPan;
            if(newPan < -maxPan) newPan = -maxPan;
            
            state.currentPan = newPan;
            viewerImg.style.transform = `scale(1.15) translateX(${state.currentPan}px)`;
        });
    }

    // Floor Selector Actions
    const floorBtns = document.querySelectorAll('.floor-btn');
    floorBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const floor = e.currentTarget.dataset.floor;
            selectFloor(floor);
        });
    });

    // Hotspot Navigation Actions
    const hotspotEls = document.querySelectorAll('.hotspot');
    hotspotEls.forEach(hs => {
        hs.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = e.currentTarget.dataset.target;
            state.currentLocationId = targetId;
            state.currentPan = 0;
            stopSpeaking();
            render();
        });
    });

    // Voice Narrator Toggle Action
    const voiceBtn = document.querySelector('.toggle-voice-btn');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const textToSpeak = e.currentTarget.dataset.text;
            speakText(textToSpeak);
        });
    }

    // Manual Pan Button Actions
    const panLeftBtn = document.querySelector('.pan-left-btn');
    const panRightBtn = document.querySelector('.pan-right-btn');
    
    if (panLeftBtn && viewerImg) {
        panLeftBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let newPan = state.currentPan + 80;
            if (newPan > 200) newPan = 200;
            state.currentPan = newPan;
            viewerImg.style.transform = `scale(1.15) translateX(${state.currentPan}px)`;
        });
    }
    
    if (panRightBtn && viewerImg) {
        panRightBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let newPan = state.currentPan - 80;
            if (newPan < -200) newPan = -200;
            state.currentPan = newPan;
            viewerImg.style.transform = `scale(1.15) translateX(${state.currentPan}px)`;
        });
    }
}

function setupDashboardInteractions() {
    // Open subview
    const openBtns = document.querySelectorAll('.open-subview-btn');
    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.activeSubView = e.currentTarget.dataset.subview;
            render();
        });
    });

    // Close subview modal
    const closeBtn = document.getElementById('close-subview-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            state.activeSubView = null;
            render();
        });
    }

    const modalBackdrop = document.getElementById('subview-modal-backdrop');
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target.id === 'subview-modal-backdrop') {
                state.activeSubView = null;
                render();
            }
        });
    }

    // --- Search Page Actions ---

    // --- Subview Action Listeners ---
    
    // 1. Manage Users View Actions
    const createUserForm = document.getElementById('create-user-form');
    if (createUserForm) {
        createUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = document.getElementById('new-name').value.trim();
            const newEmail = document.getElementById('new-email').value.trim();
            const newPassword = document.getElementById('new-password').value;
            const newRole = document.getElementById('new-role').value;

            let usersList = JSON.parse(localStorage.getItem('eau_users')) || [];

            if (usersList.some(u => u.email.toLowerCase() === newEmail.toLowerCase())) {
                showToast('Email address already registered!', 'error');
                return;
            }

            usersList.push({
                name: newName,
                email: newEmail,
                password: newPassword,
                role: newRole,
                isActive: true
            });

            localStorage.setItem('eau_users', JSON.stringify(usersList));
            showToast(`User ${newName} added successfully!`, 'success');
            logSystemActivity(`Created user account for ${newName} (${newRole})`, state.user.email);
            render();
        });
    }

    const deleteUserBtns = document.querySelectorAll('.delete-user-btn');
    deleteUserBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const emailToDelete = e.currentTarget.dataset.email;
            if (emailToDelete.toLowerCase() === state.user.email.toLowerCase()) {
                showToast('You cannot delete your own account!', 'error');
                return;
            }

            if (confirm(`Are you sure you want to delete user ${emailToDelete}?`)) {
                let usersList = JSON.parse(localStorage.getItem('eau_users')) || [];
                usersList = usersList.filter(u => u.email.toLowerCase() !== emailToDelete.toLowerCase());
                localStorage.setItem('eau_users', JSON.stringify(usersList));
                showToast('User deleted successfully.', 'info');
                logSystemActivity(`Deleted user account: ${emailToDelete}`, state.user.email);
                render();
            }
        });
    });

    const toggleStatusBtns = document.querySelectorAll('.toggle-status-btn');
    toggleStatusBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const emailToToggle = e.currentTarget.dataset.email;
            if (emailToToggle.toLowerCase() === state.user.email.toLowerCase()) {
                showToast('You cannot deactivate your own account!', 'error');
                return;
            }

            let usersList = JSON.parse(localStorage.getItem('eau_users')) || [];
            const userIndex = usersList.findIndex(u => u.email.toLowerCase() === emailToToggle.toLowerCase());
            
            if (userIndex > -1) {
                const isNowActive = !(usersList[userIndex].isActive !== false);
                usersList[userIndex].isActive = isNowActive;
                localStorage.setItem('eau_users', JSON.stringify(usersList));
                showToast(`User account is now ${isNowActive ? 'Active' : 'Suspended'}.`, 'info');
                logSystemActivity(`Toggled status of ${emailToToggle} to ${isNowActive ? 'Active' : 'Suspended'}`, state.user.email);
                render();
            }
        });
    });

    // 2. Audit Logs View Actions
    const clearLogsBtn = document.getElementById('clear-logs-btn');
    if (clearLogsBtn) {
        clearLogsBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear the entire log history?')) {
                localStorage.setItem('eau_logs', JSON.stringify([]));
                showToast('Audit trails cleared.', 'info');
                render();
            }
        });
    }

    // 3. Upload Media View Actions
    const selectMediaFileBtn = document.getElementById('select-media-file-btn');
    const mediaFileInput = document.getElementById('media-file-input');
    const dropZone = document.getElementById('drop-zone');

    if (selectMediaFileBtn && mediaFileInput) {
        selectMediaFileBtn.addEventListener('click', () => mediaFileInput.click());
        
        mediaFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) handleSimulatedUpload(file);
        });
    }

    if (dropZone) {
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropZone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropZone.classList.remove('dragover');
            }, false);
        });

        dropZone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const file = dt.files[0];
            if (file) handleSimulatedUpload(file);
        });
    }

    const deleteUploadBtns = document.querySelectorAll('.delete-upload-btn');
    deleteUploadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mediaId = e.currentTarget.dataset.id;
            let uploadedMedia = JSON.parse(localStorage.getItem('eau_uploaded_media')) || [];
            uploadedMedia = uploadedMedia.filter(item => item.id !== mediaId);
            localStorage.setItem('eau_uploaded_media', JSON.stringify(uploadedMedia));
            showToast('Uploaded content deleted successfully.', 'info');
            logSystemActivity(`Deleted uploaded media item: ${mediaId}`, state.user.email);
            render();
        });
    });

    function handleSimulatedUpload(file) {
        const locationId = document.getElementById('media-location').value;
        const locationsList = getTourLocations();
        const loc = locationsList.find(l => l.id === locationId);
        
        showToast('Processing file...', 'info');
        
        setTimeout(() => {
            let uploadedMedia = JSON.parse(localStorage.getItem('eau_uploaded_media')) || [];
            const mockUrl = loc ? loc.image : './assets/campus-hero.png';
            
            uploadedMedia.unshift({
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: file.name,
                url: mockUrl,
                locationId: locationId
            });
            
            localStorage.setItem('eau_uploaded_media', JSON.stringify(uploadedMedia));
            showToast('Media uploaded and linked successfully!', 'success');
            logSystemActivity(`Uploaded new tour media: ${file.name} for location: ${locationId}`, state.user.email);
            render();
        }, 1200);
    }

    // 4. Edit Locations View Actions
    const editLocBtns = document.querySelectorAll('.edit-location-btn');
    editLocBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const locId = e.currentTarget.dataset.id;
            const standardRow = document.getElementById(`loc-row-${locId}`);
            const editRow = document.getElementById(`loc-edit-row-${locId}`);
            
            if (standardRow && editRow) {
                standardRow.style.display = 'none';
                editRow.style.display = 'table-row';
            }
        });
    });

    const cancelEditLocBtns = document.querySelectorAll('.cancel-edit-loc-btn');
    cancelEditLocBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const locId = e.currentTarget.dataset.id;
            const standardRow = document.getElementById(`loc-row-${locId}`);
            const editRow = document.getElementById(`loc-edit-row-${locId}`);
            
            if (standardRow && editRow) {
                standardRow.style.display = 'table-row';
                editRow.style.display = 'none';
            }
        });
    });

    const editLocForms = document.querySelectorAll('.edit-location-form');
    editLocForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const locId = e.currentTarget.dataset.id;
            const newTitle = e.currentTarget.querySelector('.edit-loc-title').value.trim();
            const newIcon = e.currentTarget.querySelector('.edit-loc-icon').value.trim();
            const newDesc = e.currentTarget.querySelector('.edit-loc-desc').value.trim();

            let locationsList = getTourLocations();
            const idx = locationsList.findIndex(l => l.id === locId);
            
            if (idx > -1) {
                locationsList[idx].title = newTitle;
                locationsList[idx].icon = newIcon;
                locationsList[idx].description = newDesc;
                
                localStorage.setItem('eau_locations', JSON.stringify(locationsList));
                showToast(`Location ${newTitle} updated!`, 'success');
                logSystemActivity(`Updated tour location info: ${locId}`, state.user.email);
                
                render();
            }
        });
    });

    // 5. Bookmarks Actions
    const removeBookmarkBtns = document.querySelectorAll('.remove-bookmark-btn');
    removeBookmarkBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const locId = e.currentTarget.dataset.id;
            toggleBookmark(locId);
        });
    });

    const goToTourBtns = document.querySelectorAll('.go-to-tour-loc-btn');
    goToTourBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.currentLocationId = e.currentTarget.dataset.id;
            state.activeSubView = null;
            state.currentPan = 0;
        });
    });

    // 6. Feedback View Actions
    const starBtns = document.querySelectorAll('#feedback-stars .star-btn');
    starBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const ratingValue = parseInt(e.currentTarget.dataset.value, 10);
            state.tempFeedbackRating = ratingValue;
            
            starBtns.forEach(star => {
                const val = parseInt(star.dataset.value, 10);
                if (val <= ratingValue) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        });
    });

    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const commentVal = document.getElementById('feedback-comment').value.trim();
            const now = new Date();
            const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

            let feedbackList = JSON.parse(localStorage.getItem('eau_feedback')) || [];
            feedbackList.unshift({
                name: state.user.name,
                role: state.user.role,
                rating: state.tempFeedbackRating,
                comment: commentVal,
                date: dateStr
            });

            localStorage.setItem('eau_feedback', JSON.stringify(feedbackList));
            showToast('Feedback submitted successfully. Thank you!', 'success');
            logSystemActivity('Submitted user feedback', state.user.email);
            
            state.tempFeedbackRating = 5;
            render();
        });
    }

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            state.isAuthenticated = false;
            state.user = { name: 'Student', email: '', role: 'student' };
            state.activeSubView = null;
            localStorage.removeItem('eau_auth');
            localStorage.removeItem('eau_user');
            showToast('Successfully signed out.', 'info');
            window.location.hash = '#/auth';
        });
    }
}

function setupSearchInteractions() {
    const searchForm = document.getElementById('facility-search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const value = document.getElementById('facility-search-input').value.trim();
            state.searchQuery = value;
            state.searchResultIndex = 0;
            render();
        });
    }

    const clearSearchBtn = document.getElementById('clear-facility-search-btn');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            state.searchQuery = '';
            state.searchResultIndex = 0;
            render();
        });
    }

    const resultItems = document.querySelectorAll('.search-result-item');
    resultItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const locId = e.currentTarget.dataset.id;
            const index = Number(e.currentTarget.dataset.index);
            state.searchQuery = document.getElementById('facility-search-input').value.trim();
            state.searchResultIndex = index;
            state.currentLocationId = locId;
            render();
        });
    });
}

function setupAuthInteractions() {
    const authForm = document.getElementById('auth-form');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const nameInput = document.getElementById('name');
            const roleInput = document.getElementById('role');
            const submitBtn = document.querySelector('.auth-submit-btn');
            
            const email = emailInput ? emailInput.value.trim() : '';
            const password = passwordInput ? passwordInput.value : '';
            const name = nameInput ? nameInput.value.trim() : '';
            const role = roleInput ? roleInput.value : 'student';
            
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="ph ph-spinner-gap" style="animation: spin 1s linear infinite;"></i> Processing...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                let usersList = JSON.parse(localStorage.getItem('eau_users')) || [];
                
                if (state.authMode === 'signup') {
                    // Check if email already registered
                    if (usersList.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                        showToast('This email is already registered!', 'error');
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.opacity = '1';
                        return;
                    }
                    
                    // Add new user
                    const newUser = { name, email, password, role, isActive: true };
                    usersList.push(newUser);
                    localStorage.setItem('eau_users', JSON.stringify(usersList));
                    
                    // Log in automatically
                    state.isAuthenticated = true;
                    state.user = { name, email, role };
                    localStorage.setItem('eau_auth', 'true');
                    localStorage.setItem('eau_user', JSON.stringify(state.user));
                    
                    showToast('Account created successfully!', 'success');
                    logSystemActivity(`Account created for ${name} (${role})`, email);
                    
                    window.location.hash = '#/dashboard';
                } else {
                    // Sign In
                    const foundUser = usersList.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
                    
                    if (!foundUser) {
                        showToast('Invalid email or password!', 'error');
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.opacity = '1';
                        return;
                    }

                    if (foundUser.isActive === false) {
                        showToast('This account has been suspended by an Administrator.', 'error');
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.opacity = '1';
                        return;
                    }
                    
                    state.isAuthenticated = true;
                    state.user = { name: foundUser.name, email: foundUser.email, role: foundUser.role };
                    localStorage.setItem('eau_auth', 'true');
                    localStorage.setItem('eau_user', JSON.stringify(state.user));
                    
                    showToast(`Welcome back, ${foundUser.name}!`, 'success');
                    logSystemActivity(`User logged in`, foundUser.email);
                    
                    window.location.hash = '#/dashboard';
                }
            }, 800);
        });
    }

    const toggleBtns = document.querySelectorAll('.toggle-auth-mode');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.authMode = e.currentTarget.dataset.mode;
            render();
        });
    });
}

// --- Initialization ---

window.addEventListener('hashchange', () => {
    state.currentRoute = window.location.hash;
    render();
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    if (!window.location.hash) {
        window.location.hash = '#/';
    } else {
        render();
    }
});
