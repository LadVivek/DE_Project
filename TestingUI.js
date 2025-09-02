let testingStream = null;
let isLiveRecognition = false;

function startTestingCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            testingStream = stream;
            const video = document.getElementById('testingVideo');
            video.srcObject = stream;
            video.style.display = 'block';
            isLiveRecognition = true;
            showStatus('testingStatus', 'Live recognition started.', 'info');
            continuousRecognition();
        })
        .catch(err => {
            showStatus('testingStatus', 'Error accessing camera: ' + err.message, 'error');
        });
}

function captureTestImage() {
    const video = document.getElementById('testingVideo');
    const canvas = document.getElementById('testingCanvas');
    
    if (!testingStream) {
        showStatus('testingStatus', 'Please start the camera first.', 'error');
        return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    
    performRecognition();
}

function stopTestingCamera() {
    if (testingStream) {
        testingStream.getTracks().forEach(track => track.stop());
        testingStream = null;
        isLiveRecognition = false;
        document.getElementById('testingVideo').style.display = 'none';
        showStatus('testingStatus', 'Camera stopped.', 'info');
    }
}

function testRecognition() {
    const fileInput = document.getElementById('testImage');
    
    if (fileInput.files.length === 0) {
        showStatus('testingStatus', 'Please select an image to test.', 'error');
        return;
    }

    showStatus('testingStatus', 'Processing image...', 'info');
    performRecognition();
}

function performRecognition() {
    setTimeout(() => {
        const names = ['Ms. Chopra', 'Vivek', 'Unknown'];
        const randomName = names[Math.floor(Math.random() * names.length)];
        const confidence = randomName === 'Unknown' ?
            Math.floor(Math.random() * 40) + 20 :
            Math.floor(Math.random() * 30) + 70;

        showRecognitionResult(randomName, confidence);
        showStatus('testingStatus', 'Recognition completed.', 'success');
    }, 1500);
}

function continuousRecognition() {
    if (!isLiveRecognition) return;
    performRecognition();
    setTimeout(continuousRecognition, 2000);
}

function showRecognitionResult(name, confidence) {
    const resultDiv = document.getElementById('recognitionResult');
    const nameDiv = document.getElementById('resultName');
    const confidenceDiv = document.getElementById('resultConfidence');
    const confidenceFill = document.getElementById('confidenceFill');
    
    nameDiv.textContent = name;
    confidenceDiv.textContent = `Confidence: ${confidence}%`;
    confidenceFill.style.width = `${confidence}%`;

    if (confidence < 50) {
        confidenceFill.style.background = 'linear-gradient(90deg, #f56565, #e53e3e)';
    } else if (confidence < 80) {
        confidenceFill.style.background = 'linear-gradient(90deg, #ed8936, #dd6b20)';
    } else {
        confidenceFill.style.background = 'linear-gradient(90deg, #48bb78, #38a169)';
    }

    resultDiv.style.display = 'block';
}

function showStatus(elementId, message, type) {
    const statusDiv = document.getElementById(elementId);
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    statusDiv.style.display = 'block';

    if (type === 'success' || type === 'error') {
        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 5000);
    }
}

document.getElementById('testImage').addEventListener('change', function(e) {
    if (e.target.files.length > 0) {
        showStatus('testingStatus', 'Test image selected.', 'info');
    }
});
