// Get all DOM elements
const urlInput = document.getElementById('urlInput');
const dotColorInput = document.getElementById('dotColor');
const bgColorInput = document.getElementById('bgColor');
const cornerRadiusInput = document.getElementById('cornerRadius');
const qrSizeInput = document.getElementById('qrSize');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');

// Display elements
const dotColorValue = document.getElementById('dotColorValue');
const bgColorValue = document.getElementById('bgColorValue');
const cornerValue = document.getElementById('cornerValue');
const sizeValue = document.getElementById('sizeValue');

// Preview containers
const qrStandardContainer = document.getElementById('qrStandard');
const qrGlassContainer = document.getElementById('qrGlass');

// State management
let qrInstance = null;
let qrInstanceGlass = null;

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    generateQRCode();
    updateColorValues();
    updateSliderValues();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    urlInput.addEventListener('input', generateQRCode);
    dotColorInput.addEventListener('change', () => {
        updateColorValues();
        generateQRCode();
    });
    bgColorInput.addEventListener('change', () => {
        updateColorValues();
        generateQRCode();
    });
    cornerRadiusInput.addEventListener('input', () => {
        updateSliderValues();
        applyCornerRadius();
    });
    qrSizeInput.addEventListener('input', () => {
        updateSliderValues();
        resizeQRCode();
    });
    downloadBtn.addEventListener('click', downloadQRCode);
    resetBtn.addEventListener('click', resetToDefaults);
}

// Generate QR Code
function generateQRCode() {
    const url = urlInput.value.trim() || 'https://example.com';
    const dotColor = dotColorInput.value;
    const bgColor = bgColorInput.value;
    const size = parseInt(qrSizeInput.value);

    // Clear previous instances
    qrStandardContainer.innerHTML = '';
    qrGlassContainer.innerHTML = '';

    // Generate standard QR code
    qrInstance = new QRCode(qrStandardContainer, {
        text: url,
        width: size,
        height: size,
        colorDark: dotColor,
        colorLight: bgColor,
        correctLevel: QRCode.CorrectLevel.H
    });

    // Generate glass effect QR code
    qrInstanceGlass = new QRCode(qrGlassContainer, {
        text: url,
        width: size,
        height: size,
        colorDark: dotColor,
        colorLight: bgColor,
        correctLevel: QRCode.CorrectLevel.H
    });

    // Apply corner radius
    applyCornerRadius();
}

// Apply corner radius effect
function applyCornerRadius() {
    const radius = parseInt(cornerRadiusInput.value);
    const radiusPercent = (radius / 50) * 100;

    // Apply to all SVG elements or canvas
    const svgs = document.querySelectorAll('#qrcode svg, #qrGlass svg');
    const canvases = document.querySelectorAll('#qrcode canvas, #qrGlass canvas');

    svgs.forEach(svg => {
        svg.style.borderRadius = radiusPercent + '%';
    });

    canvases.forEach(canvas => {
        canvas.style.borderRadius = radiusPercent + '%';
    });
}

// Resize QR Code
function resizeQRCode() {
    const size = parseInt(qrSizeInput.value);

    if (qrInstance) {
        qrInstance.clear();
        qrInstance.makeCode(urlInput.value.trim() || 'https://example.com');

        // Resize the container
        const qrCodeElement = qrStandardContainer.querySelector('svg') || qrStandardContainer.querySelector('canvas');
        if (qrCodeElement) {
            qrCodeElement.style.width = size + 'px';
            qrCodeElement.style.height = size + 'px';
        }
    }

    if (qrInstanceGlass) {
        qrInstanceGlass.clear();
        qrInstanceGlass.makeCode(urlInput.value.trim() || 'https://example.com');

        // Resize the container
        const qrCodeElement = qrGlassContainer.querySelector('svg') || qrGlassContainer.querySelector('canvas');
        if (qrCodeElement) {
            qrCodeElement.style.width = size + 'px';
            qrCodeElement.style.height = size + 'px';
        }
    }

    applyCornerRadius();
}

// Update color display values
function updateColorValues() {
    dotColorValue.textContent = dotColorInput.value.toUpperCase();
    bgColorValue.textContent = bgColorInput.value.toUpperCase();
}

// Update slider display values
function updateSliderValues() {
    cornerValue.textContent = cornerRadiusInput.value + '%';
    sizeValue.textContent = qrSizeInput.value + 'px';
}

// Download QR Code
function downloadQRCode() {
    const canvas = qrStandardContainer.querySelector('canvas');
    
    if (!canvas) {
        // If it's SVG, we need to convert it to canvas
        const svg = qrStandardContainer.querySelector('svg');
        if (svg) {
            const svgData = new XMLSerializer().serializeToString(svg);
            const img = new Image();
            img.onload = function() {
                const downloadCanvas = document.createElement('canvas');
                downloadCanvas.width = img.width;
                downloadCanvas.height = img.height;
                const ctx = downloadCanvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                const link = document.createElement('a');
                link.href = downloadCanvas.toDataURL('image/png');
                link.download = 'custom-qr-code.png';
                link.click();
            };
            img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
        }
        return;
    }

    // Download from canvas directly
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'custom-qr-code.png';
    link.click();
}

// Reset to defaults
function resetToDefaults() {
    urlInput.value = 'https://github.com';
    dotColorInput.value = '#000000';
    bgColorInput.value = '#FFFFFF';
    cornerRadiusInput.value = '0';
    qrSizeInput.value = '250';

    updateColorValues();
    updateSliderValues();
    generateQRCode();
}

// Allow Enter key to generate QR code
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateQRCode();
    }
});

// Real-time color updates in the form
dotColorInput.addEventListener('input', updateColorValues);
bgColorInput.addEventListener('input', updateColorValues);
cornerRadiusInput.addEventListener('input', updateSliderValues);
qrSizeInput.addEventListener('input', updateSliderValues);
