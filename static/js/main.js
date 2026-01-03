// Global variables
let uploadedFile = null;
let uploadedFileName = '';
let processedData = null;

// Scroll functions
function scrollToUpload() {
    document.getElementById('upload').scrollIntoView({ behavior: 'smooth' });
}

// File upload handling
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');

// Drag and drop
if (uploadArea) {
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary-color)';
        uploadArea.style.background = 'rgba(0, 255, 157, 0.1)';
    });

    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-color)';
        uploadArea.style.background = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-color)';
        uploadArea.style.background = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
}

// File input change
if (fileInput) {
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });
}

// Handle file selection
function handleFile(file) {
    const allowedTypes = ['application/json', 'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    
    if (!allowedTypes.includes(file.type) && !file.name.endsWith('.json') && !file.name.endsWith('.csv') && !file.name.endsWith('.xlsx')) {
        showNotification('Ýalňyş faýl görnüşi! JSON, CSV ýa-da XLSX faýl saýlaň.', 'error');
        return;
    }
    
    if (file.size > 16 * 1024 * 1024) {
        showNotification('Faýl gaty uly! Maksimum ölçeg: 16MB', 'error');
        return;
    }
    
    uploadedFile = file;
    showFileInfo(file);
    uploadFile(file);
}

// Show file info
function showFileInfo(file) {
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    
    uploadArea.style.display = 'none';
    fileInfo.style.display = 'block';
}

// Remove file
function removeFile() {
    uploadedFile = null;
    uploadedFileName = '';
    
    uploadArea.style.display = 'flex';
    fileInfo.style.display = 'none';
    
    const optionsSection = document.getElementById('optionsSection');
    const resultsSection = document.getElementById('resultsSection');
    
    if (optionsSection) optionsSection.style.display = 'none';
    if (resultsSection) resultsSection.style.display = 'none';
    
    fileInput.value = '';
}

// Upload file to server
async function uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    progressBar.style.display = 'block';
    progressFill.style.width = '0%';
    
    try {
        // Simulate progress
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 10;
            progressFill.style.width = progress + '%';
            if (progress >= 90) {
                clearInterval(progressInterval);
            }
        }, 100);
        
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });
        
        clearInterval(progressInterval);
        progressFill.style.width = '100%';
        
        const result = await response.json();
        
        if (result.success) {
            uploadedFileName = result.filename;
            showNotification('Faýl üstünlikli ýüklendi!', 'success');
            
            setTimeout(() => {
                progressBar.style.display = 'none';
                showOptions();
            }, 500);
        } else {
            throw new Error(result.error || 'Ýükleme şowsuz boldy');
        }
    } catch (error) {
        console.error('Upload error:', error);
        showNotification('Ýalňyşlyk: ' + error.message, 'error');
        progressBar.style.display = 'none';
    }
}

// Show processing options
function showOptions() {
    const optionsSection = document.getElementById('optionsSection');
    if (optionsSection) {
        optionsSection.style.display = 'block';
        optionsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Analyze data
async function analyzeData() {
    if (!uploadedFileName) {
        showNotification('Ilki faýl ýükläň!', 'error');
        return;
    }
    
    showNotification('Analiz edilýär... garaşyň', 'info');
    
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filename: uploadedFileName
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showAnalysisResults(result.analysis);
            showNotification('Analiz tamamlandy!', 'success');
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error('Analysis error:', error);
        showNotification('Analiz ýalňyşlygy: ' + error.message, 'error');
    }
}

// Show analysis results
function showAnalysisResults(analysis) {
    const statsGrid = document.getElementById('statsGrid');
    
    statsGrid.innerHTML = `
        <div class="stat-card">
            <h4>Jemi Ýazgylar</h4>
            <p>${analysis.total_records}</p>
        </div>
        <div class="stat-card">
            <h4>Jemi Meýdanlar</h4>
            <p>${analysis.total_fields}</p>
        </div>
        <div class="stat-card">
            <h4>Hil Baly</h4>
            <p>${analysis.data_quality_score}%</p>
        </div>
        <div class="stat-card">
            <h4>Ýok Bahalar</h4>
            <p>${Object.keys(analysis.missing_values || {}).length}</p>
        </div>
    `;
    
    const dataPreview = document.getElementById('dataPreview');
    dataPreview.textContent = JSON.stringify(analysis, null, 2);
    
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Process data
async function processData() {
    if (!uploadedFileName) {
        showNotification('Ilki faýl ýükläň!', 'error');
        return;
    }
    
    // Get cleaning options
    const cleanOptions = {
        remove_nulls: document.getElementById('removeNulls')?.checked || false,
        remove_duplicates: document.getElementById('removeDuplicates')?.checked || false,
        remove_empty: false,
        remove_html: document.getElementById('removeHtml')?.checked || false,
        normalize_unicode: document.getElementById('normalizeUnicode')?.checked || false,
        validate_emails: document.getElementById('validateEmails')?.checked || false,
        validate_urls: document.getElementById('validateUrls')?.checked || false,
        format_phones: true
    };
    
    // Get preprocessing operations
    const preprocessOperations = [];
    const preprocessCheckboxes = document.querySelectorAll('.preprocess-option');
    preprocessCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            preprocessOperations.push(checkbox.id);
        }
    });
    
    showNotification('Maglumatlar işlenilýär... garaşyň', 'info');
    
    try {
        // Step 1: Clean data
        const cleanResponse = await fetch('/api/clean', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filename: uploadedFileName,
                options: cleanOptions
            })
        });
        
        const cleanResult = await cleanResponse.json();
        
        if (!cleanResult.success) {
            throw new Error(cleanResult.error);
        }
        
        // Step 2: Preprocess data (if options selected)
        let finalResult = cleanResult;
        
        if (preprocessOperations.length > 0) {
            const preprocessResponse = await fetch('/api/preprocess', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    filename: 'cleaned_' + uploadedFileName,
                    operations: preprocessOperations
                })
            });
            
            finalResult = await preprocessResponse.json();
            
            if (!finalResult.success) {
                throw new Error(finalResult.error);
            }
        }
        
        // Show results
        processedData = finalResult;
        showProcessingResults(finalResult);
        showNotification('Işlemek üstünlikli tamamlandy! ✓', 'success');
        
    } catch (error) {
        console.error('Processing error:', error);
        showNotification('Işlemekde ýalňyşlyk: ' + error.message, 'error');
    }
}

// Show processing results
function showProcessingResults(result) {
    const statsGrid = document.getElementById('statsGrid');
    const stats = result.stats;
    
    let statsHTML = '';
    
    if (stats.total_records !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>Jemi Ýazgylar</h4>
                <p>${stats.total_records || 0}</p>
            </div>
        `;
    }
    
    if (stats.cleaned_records !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>Arassalanan Ýazgylar</h4>
                <p>${stats.cleaned_records || 0}</p>
            </div>
        `;
    }
    
    if (stats.removed_records !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>Aýrylan Ýazgylar</h4>
                <p>${stats.removed_records || 0}</p>
            </div>
        `;
    }
    
    if (stats.fixed_fields !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>Düzedilen Meýdanlar</h4>
                <p>${stats.fixed_fields || 0}</p>
            </div>
        `;
    }
    
    if (stats.operations_applied !== undefined) {
        statsHTML += `
            <div class="stat-card">
                <h4>Ulanlan Operasiýalar</h4>
                <p>${stats.operations_applied || 0}</p>
            </div>
        `;
    }
    
    statsGrid.innerHTML = statsHTML;
    
    // Show data preview
    const dataPreview = document.getElementById('dataPreview');
    const previewData = result.cleaned_data || result.processed_data || [];
    dataPreview.textContent = JSON.stringify(previewData.slice(0, 5), null, 2);
    
    // Setup download button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn && result.download_url) {
        downloadBtn.onclick = () => {
            window.location.href = result.download_url;
        };
    }
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '12px';
    notification.style.zIndex = '10000';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    notification.style.animation = 'slideIn 0.3s ease';
    
    if (type === 'success') {
        notification.style.background = 'var(--success)';
        notification.style.color = 'var(--dark-bg)';
    } else if (type === 'error') {
        notification.style.background = 'var(--error)';
        notification.style.color = 'white';
    } else {
        notification.style.background = 'var(--secondary-color)';
        notification.style.color = 'var(--dark-bg)';
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);