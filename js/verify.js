const params = new URLSearchParams(window.location.search);
const certificateId = params.get("id");
const verifyForm = document.getElementById("verifyForm");
const certificateInput = document.getElementById("certificateInput");
const resultSection = document.getElementById("verificationResult");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const certificateDetails = document.getElementById("certificateDetails");
if (certificateId){
    certificateInput.value = certificateId;
    verifyCertificate(certificateId);
}
verifyForm.addEventListener("submit", event => {
    event.preventDefault();
    const id = certificateInput.value.trim();
    if (!id) return;
    verifyCertificate(id);
});

function verifyCertificate(id){
    const certificates = JSON.parse(localStorage.getItem("certificates")) || [];
    const certificate = certificates.find(c => c.id === id || c.number === id);
    resultSection.hidden = false;
    if (!certificate){
        showNotFound();
        return;
    }
    showCertificate(certificate);
}

function showNotFound(){
    resultSection.className = "verification-result not-found";
    resultIcon.textContent = "❎";
    resultTitle.textContent = "Certificate Not Found";
    resultMessage.textContent = "no matching certificate was found in this browser's local data";
    certificateDetails.hidden = true;
}

function showCertificate(certificate){
    resultSection.className = "verification-result found";
    resultIcon.textContent = "✅";
    resultTitle.textContent = "Certificate Found";
    resultMessage.textContent = "This certificate exists in current browser's local records. Its aauthenticity has not been independently verified.";
    certificateDetails.hidden = false;
    document.getElementById("verifiedStudent").textContent = certificate.student || "-";
    document.getElementById("verifiedExam").textContent = certificate.exam || "-";
    document.getElementById("verifiedScore").textContent = `${certificate.score}/${certificate.total} (${certificate.percent}%)`;
    document.getElementById("verifiedGrade").textContent = certificate.grade || "-";
    document.getElementById("verifiedDate").textContent = certificate.date || "-";
    document.getElementById("verifiedNumber").textContent = certificate.number || "-";
}