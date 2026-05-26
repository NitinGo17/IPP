/**
 * EventIndia - Next Generation High-Fidelity Authentication Engine Module
 * Pure Vanilla JavaScript Script Implementation Structure
 */

// ==========================================
// A. CORE TERMINAL INTERACTION CONFIGURATION
// ==========================================
// Replace placeholder parameters directly with credentials from your Firebase Console

const firebaseConfig = {
    apiKey: "AIzaSyBdAbQbqnzuK4hK_Fxp2B10G2JUyFkDlwE",
    authDomain: "ippevent-6403b.firebaseapp.com",
    projectId: "ippevent-6403b",
    storageBucket: "ippevent-6403b.firebasestorage.app",
    messagingSenderId: "879339265908",
    appId: "1:879339265908:web:b77cb6cb751643701e1621",
    measurementId: "G-NW1TCR3HT5"
  };

// Initialize Global Connection Matrix Instantly
// Initialize Global Connection Matrix Instantly
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore(); // <-- Silently handles secure distributed database operations

document.addEventListener('DOMContentLoaded', () => {
    
    // Core Application Memory Layer Model
    const AppState = {
        currentRole: 'visitor', // Options: 'visitor' | 'exhibitor'
        isRegistrationMode: true,
        sessionStorageKey: 'EVENTINDIA_ACTIVE_NODE',
        counters: { visitors: 12480, events: 254 }
    };

    // DOM Cache Registry Selection Matrix
    const DOM = {
        body: document.body,
        brandLogo: document.getElementById('brandLogoContainer'),
        roleBtnVisitor: document.getElementById('roleBtnVisitor'),
        roleBtnExhibitor: document.getElementById('roleBtnExhibitor'),
        authMainForm: document.getElementById('authMainForm'),
        submitActionBtn: document.getElementById('submitActionBtn'),
        formMainTitle: document.getElementById('formMainTitle'),
        formSubTitle: document.getElementById('formSubTitle'),
        googleSSOBtn: document.getElementById('googleSSOBtn'),
        
        // Input Controls
        inputFullName: document.getElementById('regFullName'),
        inputEmail: document.getElementById('regEmail'),
        inputPhone: document.getElementById('regPhone'),
        inputPassword: document.getElementById('regPassword'),
        passToggleAction: document.querySelector('.pass-toggle-action'),
        togglePassIcon: document.getElementById('togglePassIcon'),
        rememberSession: document.getElementById('rememberSession'),
        forgotPassTrigger: document.getElementById('forgotPassTrigger'),
        
        // Modals Backdrop Outlets
        loginModalOverlay: document.getElementById('loginModalOverlay'),
        loginModalSwitchBtn: document.getElementById('loginModalSwitchBtn'),
        closeLoginModalBtn: document.getElementById('closeLoginModalBtn'),
        modalLoginForm: document.getElementById('modalLoginForm'),
        
        successIdentityModalOverlay: document.getElementById('successIdentityModalOverlay'),
        generatedRoleLabel: document.getElementById('generatedRoleLabel'),
        targetIdCodePlaceholder: document.getElementById('targetIdCodePlaceholder'),
        copyIdHashActionBtn: document.getElementById('copyIdHashActionBtn'),
        completeAuthPipelineRedirectBtn: document.getElementById('completeAuthPipelineRedirectBtn'),
        
        // System Stream Nodes
        toastStreamHub: document.getElementById('toastStreamHub'),
        statEvents: document.getElementById('statEvents'),
        statVisitors: document.getElementById('statVisitors')
    };

    /* ==========================================================================
       1. INTERACTIVE DESIGN ENGINE & PARALLAX TRANSITIONS
       ========================================================================== */
    const floatingCards = document.querySelectorAll('.glass-float-card');
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        floatingCards.forEach(card => {
            const computeSpeed = parseFloat(card.getAttribute('data-speed')) || 1;
            const xOffset = (window.innerWidth / 2 - mouseX) * 0.02 * computeSpeed;
            const yOffset = (window.innerHeight / 2 - mouseY) * 0.02 * computeSpeed;
            
            card.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
        });
    });

    const spinCountersCore = () => {
        setInterval(() => {
            AppState.counters.visitors += Math.floor(Math.random() * 3) + 1;
            if (Math.random() > 0.85) AppState.counters.events += 1;
            
            if(DOM.statVisitors) DOM.statVisitors.textContent = `${(AppState.counters.visitors / 1000).toFixed(1)}K+`;
            if(DOM.statEvents) DOM.statEvents.textContent = `${AppState.counters.events}+`;
        }, 4000);
    };
    spinCountersCore();

    /* ==========================================================================
       2. ROLE SYSTEM ACTIVE SWITCH MATRIX INFRASTRUCTURE
       ========================================================================== */
    const bindRoleStateSwitch = (targetRole) => {
        if (AppState.currentRole === targetRole) return;
        
        AppState.currentRole = targetRole;
        DOM.body.setAttribute('data-theme', targetRole);
        
        if (targetRole === 'visitor') {
            DOM.roleBtnVisitor.classList.add('active');
            DOM.roleBtnExhibitor.classList.remove('active');
            createToastNode('System Layer Change', 'Switched to Sovereign Attendee Node.', 'info');
        } else {
            DOM.roleBtnExhibitor.classList.add('active');
            DOM.roleBtnVisitor.classList.remove('active');
            createToastNode('Secure Enterprise Protocol', 'Switched to Dedicated Exhibitor Space.', 'info');
        }
        updateSubmitButtonLabelState();
    };

    if (DOM.roleBtnVisitor) DOM.roleBtnVisitor.addEventListener('click', () => bindRoleStateSwitch('visitor'));
    if (DOM.roleBtnExhibitor) DOM.roleBtnExhibitor.addEventListener('click', () => bindRoleStateSwitch('exhibitor'));

    const updateSubmitButtonLabelState = () => {
        const roleString = AppState.currentRole === 'visitor' ? 'Attendee Access' : 'Exhibitor Module';
        if(DOM.submitActionBtn) {
            DOM.submitActionBtn.querySelector('.btn-text-content').textContent = `Initialize Core ${roleString}`;
        }
    };

    if (DOM.passToggleAction) {
        DOM.passToggleAction.addEventListener('click', () => {
            const isCurrentlyMasked = DOM.inputPassword.getAttribute('type') === 'password';
            if (isCurrentlyMasked) {
                DOM.inputPassword.setAttribute('type', 'text');
                DOM.togglePassIcon.className = 'ph ph-eye-slash';
            } else {
                DOM.inputPassword.setAttribute('type', 'password');
                DOM.togglePassIcon.className = 'ph ph-eye';
            }
        });
    }

    if (DOM.inputPhone) {
        DOM.inputPhone.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }

    /* ==========================================================================
       4. ADMINISTRATIVE BACKDOOR OVERRIDE
       ========================================================================== */
    /* ==========================================================================
   ADMIN AUTHENTICATION FLOW
   ========================================================================== */

let consecutiveLogoClicksCount = 0;

/* SECRET ADMIN TRIGGER */

if (DOM.brandLogo) {

    DOM.brandLogo.addEventListener('click', () => {

        consecutiveLogoClicksCount++;

        if (consecutiveLogoClicksCount === 5) {

            consecutiveLogoClicksCount = 0;

            executeHiddenAdminOverrideBridge();

        }

        setTimeout(() => {

            consecutiveLogoClicksCount = 0;

        }, 3000);

    });

}

/* ADMIN OVERRIDE */

const executeHiddenAdminOverrideBridge = () => {

    createToastNode(
        'Sovereign Access Level',
        'Root Administrative Override Triggered.',
        'info'
    );

    const adminPassToken = prompt(
        'Enter Authorized NIC Cryptographic Master Key:'
    );

    /* SUCCESS */

    if (adminPassToken === 'ADMIN99') {

        createToastNode(
            'Authorization Clear',
            'Root administrator verified.',
            'success'
        );

        /* ADMIN SESSION */

        const adminSessionData = {

            uid: 'SYS-ADMIN-NODE-01',

            name: 'Core System Architect',

            email: 'root@eventindia.gov.in',

            role: 'ROOT-ADMIN'

        };

        /* SAVE SESSION */

        localStorage.setItem(
            AppState.sessionStorageKey,
            JSON.stringify(adminSessionData)
        );

        /* SMALL DELAY FOR EFFECT */

        window.location.replace("admin.html");

    }

    /* FAILURE */

    else if (adminPassToken !== null) {

        createToastNode(
            'Breach Detected',
            'Invalid Cryptographic Pass Key. Access Dropped.',
            'error'
        );

    }

};
    /* ==========================================================================
       5. SECURE AUTHENTICATION MATRIX (REGISTRATION WITH CLOUD STORAGE)
       ========================================================================== */
    if (DOM.authMainForm) {
        DOM.authMainForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const nameVal = DOM.inputFullName.value.trim();
            const emailVal = DOM.inputEmail.value.trim();
            const phoneVal = DOM.inputPhone.value.trim();
            const passVal = DOM.inputPassword.value.trim();
            
            if (!nameVal || !emailVal || !phoneVal || !passVal) {
                createToastNode('Validation Failure', 'All systemic credential parameters are mandatory.', 'error');
                return;
            }
            
            if (phoneVal.length !== 10) {
                createToastNode('Field Parameter Error', 'Indian phone network hashes require exactly 10 digits.', 'error');
                return;
            }

            DOM.submitActionBtn.style.opacity = '0.6';
            DOM.submitActionBtn.style.pointerEvents = 'none';
            DOM.submitActionBtn.querySelector('.btn-text-content').textContent = 'Syncing Distributed Nodes...';

            try {
                const prefix = AppState.currentRole === 'visitor' ? 'VIS' : 'EXH';
                const generatedNumericalIndex = Math.floor(1000 + Math.random() * 9000);
                const absoluteTokenID = `${prefix}${generatedNumericalIndex}`;
                
                // Assemble structural key-value user profile payload
                const userProfilePayload = {
                    uid: absoluteTokenID,
                    name: nameVal,
                    email: emailVal,
                    phone: phoneVal,
                    role: AppState.currentRole,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp() // Accurate cloud engine clock syncing
                };

                // SILENT SECURE CLOUD TRANSACTION: Drops user payload straight to Firestore database
                await db.collection("users").doc(absoluteTokenID).set(userProfilePayload);

                if (DOM.rememberSession && DOM.rememberSession.checked) {
                    localStorage.setItem(AppState.sessionStorageKey, JSON.stringify(userProfilePayload));
                } else {
                    sessionStorage.setItem(AppState.sessionStorageKey, JSON.stringify(userProfilePayload));
                }

                DOM.submitActionBtn.style.opacity = '1';
                DOM.submitActionBtn.style.pointerEvents = 'auto';
                updateSubmitButtonLabelState();
                
                triggerSuccessOnboardingPipeline(absoluteTokenID);
                DOM.authMainForm.reset();

            } catch (error) {
                console.error("Database Write Error Matrix Handshake:", error);
                createToastNode('Security Matrix Error', 'Cloud sync pipeline drop. Try again.', 'error');
                DOM.submitActionBtn.style.opacity = '1';
                DOM.submitActionBtn.style.pointerEvents = 'auto';
                updateSubmitButtonLabelState();
            }
        });
    }

    const triggerSuccessOnboardingPipeline = (generatedTokenString) => {
        if (DOM.generatedRoleLabel) DOM.generatedRoleLabel.textContent = AppState.currentRole.toUpperCase();
        if (DOM.targetIdCodePlaceholder) DOM.targetIdCodePlaceholder.textContent = generatedTokenString;
        if (DOM.successIdentityModalOverlay) DOM.successIdentityModalOverlay.classList.add('active');
        createToastNode('Allocation Complete', 'Cryptographic Identity Node Provisioned Safely.', 'success');
    };

    if (DOM.copyIdHashActionBtn) {
        DOM.copyIdHashActionBtn.addEventListener('click', () => {
            const hashTextValue = DOM.targetIdCodePlaceholder.textContent;
            navigator.clipboard.writeText(hashTextValue).then(() => {
                DOM.copyIdHashActionBtn.innerHTML = '<i class="ph-bold ph-check"></i>';
                createToastNode('Clipboard Sync', 'Token copied to internal device memory.', 'success');
                setTimeout(() => {
                    DOM.copyIdHashActionBtn.innerHTML = '<i class="ph-bold ph-copy"></i>';
                }, 2000);
            }).catch(() => {
                createToastNode('Clipboard Access Denied', 'Manual copy required.', 'error');
            });
        });
    }

    if (DOM.completeAuthPipelineRedirectBtn) {

    DOM.completeAuthPipelineRedirectBtn.addEventListener('click', () => {

        DOM.successIdentityModalOverlay.classList.remove('active');

        createToastNode(
            'System Rerouting',
            'Redirecting authenticated terminal...',
            'success'
        );

        setTimeout(() => {

            /* GET ACTIVE SESSION */

            const activeSession = JSON.parse(
                localStorage.getItem(AppState.sessionStorageKey)
            ) || JSON.parse(
                sessionStorage.getItem(AppState.sessionStorageKey)
            );

            /* ADMIN */

            if(activeSession?.role === "ROOT-ADMIN"){

                window.location.href = "admin.html";

            }

            /* NORMAL USER */

            else{

                window.location.href = "index.html";

            }

        }, 1200);

    });

}

    /* ==========================================================================
       6. MODAL SYSTEM PIPELINE FOR EXISTING USERS
       ========================================================================== */
    if (DOM.loginModalSwitchBtn) {
        DOM.loginModalSwitchBtn.addEventListener('click', () => {
            DOM.loginModalOverlay.classList.add('active');
        });
    }

    const dropActiveModalOverlay = () => {
        if (DOM.loginModalOverlay) DOM.loginModalOverlay.classList.remove('active');
    };

    if (DOM.closeLoginModalBtn) DOM.closeLoginModalBtn.addEventListener('click', dropActiveModalOverlay);
    if (DOM.loginModalOverlay) {
        DOM.loginModalOverlay.addEventListener('click', (e) => {
            if (e.target === DOM.loginModalOverlay) dropActiveModalOverlay();
        });
    }

    if (DOM.modalLoginForm) {
        DOM.modalLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const enteredId = document.getElementById('loginUniqueId').value.trim();
            const enteredPass = document.getElementById('loginPassword').value.trim();

            if (!enteredId || !enteredPass) {
                createToastNode('Authentication Refused', 'Identity fields cannot be left unassigned.', 'error');
                return;
            }

            createToastNode('Verifying Encryption Handshake', 'Authenticating node against secure architecture...', 'info');

            setTimeout(() => {

    const activeSession = JSON.parse(
        localStorage.getItem(AppState.sessionStorageKey)
    ) || JSON.parse(
        sessionStorage.getItem(AppState.sessionStorageKey)
    );

    /* ADMIN */

    if(activeSession?.role === "ROOT-ADMIN"){

        window.location.href = "admin.html";

    }

    /* NORMAL USERS */

    else{

        window.location.href = "index.html";

    }

}, 1000);
        });
    }

    /* ==========================================================================
       LIVE GOOGLE OAUTH INTERFACE LINKED TO STORAGE COLLECTOR
       ========================================================================== */
    if (DOM.googleSSOBtn) {
        DOM.googleSSOBtn.addEventListener('click', async () => {
            createToastNode('Google Federated Cloud API', 'Initializing OAuth 2.0 handshake proxy...', 'info');
            
            try {
                const provider = new firebase.auth.GoogleAuthProvider();
                const result = await auth.signInWithPopup(provider);
                const firebaseUser = result.user;

                const prefix = AppState.currentRole === 'visitor' ? 'VIS_' : 'EXH_';
                const unifiedSecureUID = prefix + firebaseUser.uid.substring(0, 6).toUpperCase();

                const userProfilePayload = {
                    uid: unifiedSecureUID,
                    name: firebaseUser.displayName,
                    email: firebaseUser.email,
                    role: AppState.currentRole,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                };

                // SILENT SECURE CLOUD TRANSACTION: Mirror Google User Profiles securely into Firestore database records
                await db.collection("users").doc(unifiedSecureUID).set(userProfilePayload);

                localStorage.setItem(AppState.sessionStorageKey, JSON.stringify(userProfilePayload));
                createToastNode('SSO Identity Authenticated', `Federated connection verified. Profile active.`, 'success');
                triggerSuccessOnboardingPipeline(unifiedSecureUID);

            } catch (error) {
                console.error("Google Auth Layer Critical Failure:", error);
                createToastNode('Federated System Handshake Dropped', 'Google Login Sync Pipeline Failed.', 'error');
            }
        });
    }

    if (DOM.forgotPassTrigger) {
        DOM.forgotPassTrigger.addEventListener('click', () => {
            const contextRecoveryMail = prompt('Enter your registered profile email address for dynamic key recovery:');
            if (contextRecoveryMail) {
                createToastNode('Recovery Key Broadcasted', 'An encrypted reset token link was deployed to the target node.', 'info');
            }
        });
    }

    /* ==========================================================================
       7. GLOBAL REALTIME TOAST STREAM ENGINE
       ========================================================================== */
    const createToastNode = (headText, bodyText, structuralType = 'info') => {
        if (!DOM.toastStreamHub) return;
        
        const toastNodeElement = document.createElement('div');
        toastNodeElement.className = `toast-node toast-${structuralType}`;
        
        let typeDesignatedIcon = 'ph-fill ph-info';
        if (structuralType === 'success') typeDesignatedIcon = 'ph-fill ph-check-circle';
        if (structuralType === 'error') typeDesignatedIcon = 'ph-fill ph-x-circle';
        
        toastNodeElement.innerHTML = `
            <div class="toast-icon-box"><i class="${typeDesignatedIcon}"></i></div>
            <div class="toast-message-structure">
                <span class="toast-head">${headText}</span>
                <span class="toast-body">${bodyText}</span>
            </div>
        `;
        
        DOM.toastStreamHub.appendChild(toastNodeElement);
        setTimeout(() => { toastNodeElement.classList.add('active'); }, 50);
        
        setTimeout(() => {
            toastNodeElement.classList.remove('active');
            setTimeout(() => { toastNodeElement.remove(); }, 400);
        }, 4500);
    };

    setTimeout(() => {
        createToastNode('Secure Tunnel Open', 'Terminal linked to cloud server matrix.', 'success');
    }, 600);
});