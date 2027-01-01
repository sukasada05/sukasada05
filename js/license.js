(function () {
    const gate = document.getElementById('dukopsLicenseGate');
    const form = document.getElementById('licenseActivationForm');
    const input = document.getElementById('licenseActivationKey');
    const errorMessage = document.getElementById('licenseGateError');
    const submitButton = form && form.querySelector('button[type="submit"]');
    const config = window.DUKOPS_LICENSE_CONFIG;

    if (!gate || !form || !input || !errorMessage || !submitButton) {
        console.error('License activation UI is missing.');
        return;
    }

    const setAppInert = isInert => {
        ['appContainer', 'splashScreen'].forEach(id => {
            const element = document.getElementById(id);
            if (element) element.inert = isInert;
        });
    };

    if (!config || typeof config.key !== 'string') {
        console.error('License activation configuration is missing or invalid.');
        gate.hidden = false;
        input.disabled = true;
        submitButton.disabled = true;
        errorMessage.textContent = 'Konfigurasi aktivasi tidak tersedia.';
        setAppInert(true);
        return;
    }

    const expectedKey = config.key.trim().toUpperCase();
    if (!expectedKey) return;

    const storageKey = 'dukopsLicenseActivation';
    try {
        if (localStorage.getItem(storageKey) === expectedKey) return;
    } catch (error) {
        console.warn('Could not read the saved activation:', error);
    }

    gate.hidden = false;
    setAppInert(true);
    input.focus();

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        errorMessage.textContent = '';

        if (input.value.trim().toUpperCase() !== expectedKey) {
            errorMessage.textContent = 'Key aktivasi tidak valid. Silakan coba lagi.';
            input.focus();
            return;
        }

        try {
            localStorage.setItem(storageKey, expectedKey);
        } catch (error) {
            console.error('Could not save activation on this device:', error);
            errorMessage.textContent = 'Aktivasi tidak dapat disimpan. Periksa penyimpanan browser lalu coba lagi.';
            return;
        }

        gate.hidden = true;
        setAppInert(false);
    });
})();
