const params = new URLSearchParams(window.location.search);
const certificateId = params.get("id");
const verifyForm = document.getElementById("verifyForm");
const certificateInput = document.getElementById("certificateId");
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
    resultSection.hidden = false;
    resultSection.className = "verification-result not-found";
    resultIcon.textContent = "❌";
    resultTitle.textContent = "Certificate Not Found";
    resultMessage.textContent = "no matching certificate was found in this browser's local data";
    certificateDetails.style.display = "none";
    document.getElementById("verifiedStudent").textContent = "";
    document.getElementById("verifiedExam").textContent = "";
    document.getElementById("verifiedScore").textContent = "";
    document.getElementById("verifiedGrade").textContent = "";
    document.getElementById("verifiedDate").textContent = "";
    document.getElementById("verifiedNumber").textContent = "";
}

function showCertificate(certificate){
    resultSection.hidden = false;
    resultSection.className = "verification-result found";
    resultIcon.textContent = "✅";
    resultTitle.textContent = "Certificate Found";
    resultMessage.textContent = "This certificate exists in current browser's local records. Its authenticity has not been independently verified.";
    certificateDetails.style.display = "block";
    document.getElementById("verifiedStudent").textContent = certificate.student || "-";
    document.getElementById("verifiedExam").textContent = certificate.exam || "-";
    document.getElementById("verifiedScore").textContent = `${certificate.score}/${certificate.total} (${certificate.percent}%)`;
    document.getElementById("verifiedGrade").textContent = certificate.grade || "-";
    document.getElementById("verifiedDate").textContent = certificate.date || "-";
    document.getElementById("verifiedNumber").textContent = certificate.number || "-";
}