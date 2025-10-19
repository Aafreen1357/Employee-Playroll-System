        // Theme Toggle Functionality
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const html = document.documentElement;

        // Check for saved theme preference or default to light mode
        const currentTheme = localStorage.getItem('theme') || 'light';
        html.classList.toggle('dark', currentTheme === 'dark');
        updateThemeIcon(currentTheme);

        themeToggle.addEventListener('click', () => {
            const isDark = html.classList.contains('dark');
            html.classList.toggle('dark');
            const newTheme = isDark ? 'light' : 'dark';
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });

        function updateThemeIcon(theme) {
            themeIcon.className = theme === 'dark' ? 'fas fa-sun text-gray-600 dark:text-gray-300' : 'fas fa-moon text-gray-600 dark:text-gray-300';
        }

        // Modal Functionality
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const orgModal = document.getElementById('orgModal');
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const getStartedBtn = document.getElementById('getStartedBtn');
        const registerOrgBtn = document.getElementById('registerOrgBtn');
        const closeLogin = document.getElementById('closeLogin');
        const closeSignup = document.getElementById('closeSignup');
        const closeOrg = document.getElementById('closeOrg');
        const switchToSignup = document.getElementById('switchToSignup');
        const switchToLogin = document.getElementById('switchToLogin');

        // Show modals
        loginBtn.addEventListener('click', () => showModal(loginModal));
        signupBtn.addEventListener('click', () => showModal(signupModal));
        getStartedBtn.addEventListener('click', () => showModal(signupModal));
        registerOrgBtn.addEventListener('click', () => showModal(orgModal));

        // Close modals
        closeLogin.addEventListener('click', () => hideModal(loginModal));
        closeSignup.addEventListener('click', () => hideModal(signupModal));
        closeOrg.addEventListener('click', () => hideModal(orgModal));

        // Switch between modals
        switchToSignup.addEventListener('click', () => {
            hideModal(loginModal);
            showModal(signupModal);
        });

        switchToLogin.addEventListener('click', () => {
            hideModal(signupModal);
            showModal(loginModal);
        });

        // Close modal when clicking outside
        [loginModal, signupModal, orgModal].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    hideModal(modal);
                }
            });
        });

        function showModal(modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        }

        function hideModal(modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        }

        // Form Handling
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const orgForm = document.getElementById('orgForm');

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            // Basic validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }

            try {
                const response = await fetch('/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                const result = await response.json();

                if (response.ok) {
                    alert('Login successful!');
                    console.log('User data:', result);
                    // Optionally redirect or update UI
                    hideModal(loginModal);
                } else {
                    alert(result.error || 'Login failed');
                }
            } catch (error) {
                console.error('Login error:', error);
                alert('An error occurred during login');
            }
        });

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    // Basic validation
    if (!name || !email || !phone || !password) {
        alert('Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        alert('Please enter a valid phone number');
        return;
    }

    const signupData = {
        action_type: "insert",
        user_name: name,
        email: email,
        phone: phone,
        password: password
    };

    try {
        const response = await fetch('http://127.0.0.1:5000/user-manage', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(signupData)
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message || 'Signup successful!');
            signupForm.reset();
            hideModal(signupModal);
        } else {
            alert(result.error || 'Something went wrong. Please try again.');
        }
    } catch (error) {
        console.error('Signup error:', error);
        alert('Server not responding. Please try again later.');
    }
});


        // Organization Form Handling
        orgForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const orgData = {
                action_type: 'insert',
                name: document.getElementById('orgName').value,
                ownerName: document.getElementById('orgOwnerName').value,
                email: document.getElementById('orgEmail').value,
                primaryPhone: document.getElementById('orgPrimaryPhone').value,
                secondaryPhone: document.getElementById('orgSecondaryPhone').value,
                address: document.getElementById('orgAddress').value,
                gstNumber: document.getElementById('orgGST').value,
                password: document.getElementById('orgPassword').value,
                termsAccepted: document.getElementById('orgTerms').checked
            };
            
            // Validation
            if (!orgData.name || !orgData.ownerName || !orgData.email || !orgData.primaryPhone || !orgData.address || !orgData.password) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (!orgData.termsAccepted) {
                alert('Please accept the Terms of Service and Privacy Policy');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(orgData.email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Password validation
            const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
            if (!passwordRegex.test(orgData.password)) {
                alert('Password must be at least 8 characters long and contain at least one number and one special character');
                return;
            }
            
            // GST validation (if provided)
            if (orgData.gstNumber) {
                const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
                if (!gstRegex.test(orgData.gstNumber)) {
                    alert('Please enter a valid GST number (e.g., 22AAAAA0000A1Z5)');
                    return;
                }
            }
            
            // Phone validation
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(orgData.primaryPhone.replace(/\s/g, ''))) {
                alert('Please enter a valid primary phone number');
                return;
            }
            
            if (orgData.secondaryPhone && !phoneRegex.test(orgData.secondaryPhone.replace(/\s/g, ''))) {
                alert('Please enter a valid secondary phone number');
                return;
            }
            
            // console.log('Organization registration:', orgData);
            // alert('Organization registered successfully! You can now log in with your primary email.');
            fetch('/org-manage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orgData)
            })
            .then(res => res.json())
            .then(data => {
                alert(data.message || 'Organization registered successfully!');
            })
            .catch(err => {
                console.error(err);
                alert('Something went wrong!');
            });

            hideModal(orgModal);
            
            // Clear form
            orgForm.reset();
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add some interactive animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe feature cards for animation
        document.querySelectorAll('.grid > div').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
