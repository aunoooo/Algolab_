// Professional Algorand Wallet Application JavaScript

// Application state
let isLoading = false;

// Utility Functions
function copyToClipboard(type) {
    let textToCopy = '';
    let successMessage = '';
    
    if (type === 'address') {
        const addressElement = document.getElementById('account-address');
        if (addressElement) {
            textToCopy = addressElement.textContent.trim();
            successMessage = 'Address copied to clipboard!';
        }
    } else if (type === 'mnemonic') {
        const mnemonicElement = document.getElementById('account-mnemonic');
        if (mnemonicElement) {
            textToCopy = mnemonicElement.textContent.trim();
            successMessage = 'Mnemonic phrase copied to clipboard!';
        }
    }
    
    if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast(successMessage, 'success');
        }).catch(err => {
            console.error('Failed to copy to clipboard:', err);
            showToast('Failed to copy to clipboard', 'error');
        });
    }
}

function openFaucet() {
    const faucetUrl = 'https://bank.testnet.algorand.network/';
    window.open(faucetUrl, '_blank');
    showToast('Faucet opened in new tab', 'info');
}

function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle'} me-2"></i>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    // Initialize and show toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast element after it's hidden
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

function setButtonLoading(button, loading = true) {
    if (loading) {
        button.classList.add('btn-loading');
        button.disabled = true;
    } else {
        button.classList.remove('btn-loading');
        button.disabled = false;
    }
}

// Form submission handlers
function handleFormSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        setButtonLoading(submitButton, true);
        
        // Re-enable button after form submission
        setTimeout(() => {
            setButtonLoading(submitButton, false);
        }, 2000);
    }
}

// Enhanced clipboard functionality with fallback
function copyToClipboardFallback(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            return Promise.resolve();
        } else {
            return Promise.reject(new Error('Copy command failed'));
        }
    } catch (err) {
        return Promise.reject(err);
    } finally {
        document.body.removeChild(textArea);
    }
}

// Enhanced copy function with fallback support
function copyToClipboard(type) {
    let textToCopy = '';
    let successMessage = '';
    
    if (type === 'address') {
        const addressElement = document.getElementById('account-address');
        if (addressElement) {
            textToCopy = addressElement.textContent.trim();
            successMessage = 'Address copied to clipboard!';
        }
    } else if (type === 'mnemonic') {
        const mnemonicElement = document.getElementById('account-mnemonic');
        if (mnemonicElement) {
            textToCopy = mnemonicElement.textContent.trim();
            successMessage = 'Mnemonic phrase copied to clipboard!';
        }
    }
    
    if (textToCopy) {
        // Try modern clipboard API first, fallback to older method
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast(successMessage, 'success');
            }).catch(err => {
                console.error('Modern clipboard failed, trying fallback:', err);
                copyToClipboardFallback(textToCopy).then(() => {
                    showToast(successMessage, 'success');
                }).catch(fallbackErr => {
                    console.error('Fallback clipboard failed:', fallbackErr);
                    showToast('Failed to copy to clipboard', 'error');
                });
            });
        } else {
            copyToClipboardFallback(textToCopy).then(() => {
                showToast(successMessage, 'success');
            }).catch(err => {
                console.error('Fallback clipboard failed:', err);
                showToast('Failed to copy to clipboard', 'error');
            });
        }
    }
}

// Security warning for mnemonic display
function showMnemonicWarning() {
    const mnemonicElement = document.getElementById('account-mnemonic');
    if (mnemonicElement && mnemonicElement.textContent.trim()) {
        setTimeout(() => {
            showToast('Remember: Never share your mnemonic phrase with anyone!', 'warning');
        }, 2000);
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Algo Lab - Professional Edition Initialized');
    
    // Add form submission handlers
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            handleFormSubmission(this);
        });
    });
    
    // Show mnemonic warning if account exists
    showMnemonicWarning();
    
    // Add hover effects to buttons
    const goldButtons = document.querySelectorAll('.btn-gold');
    goldButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled && !this.classList.contains('btn-loading')) {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 4px 12px rgba(255, 215, 0, 0.3)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.disabled && !this.classList.contains('btn-loading')) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        if (alert.classList.contains('alert-dismissible')) {
            setTimeout(() => {
                const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
                bsAlert.close();
            }, 5000);
        }
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl+C or Cmd+C when address is focused
        if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
            const activeElement = document.activeElement;
            if (activeElement && activeElement.id === 'account-address') {
                e.preventDefault();
                copyToClipboard('address');
            } else if (activeElement && activeElement.id === 'account-mnemonic') {
                e.preventDefault();
                copyToClipboard('mnemonic');
            }
        }
    });
    
    // Initialize tooltips if any
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    console.log('Application ready for Algorand testnet operations');
});

// Add animation classes to elements as they come into view
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    const elementsToAnimate = document.querySelectorAll('.control-panel, .info-panel, .log-panel');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', addScrollAnimations);

// Handle connection status
function checkNetworkStatus() {
    const statusIndicator = document.querySelector('.status-indicator');
    if (navigator.onLine) {
        statusIndicator.innerHTML = '<i class="fas fa-circle text-success me-2"></i><span class="text-success">Ready - Algorand Testnet Connected</span>';
    } else {
        statusIndicator.innerHTML = '<i class="fas fa-circle text-danger me-2"></i><span class="text-danger">Offline - Check Network Connection</span>';
    }
}

// Monitor network status
window.addEventListener('online', checkNetworkStatus);
window.addEventListener('offline', checkNetworkStatus);

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}
