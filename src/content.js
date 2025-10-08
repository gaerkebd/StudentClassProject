const sidebar = document.createElement("iframe");
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "getAssignmentDetails") {
        const assignmentTitle = document.querySelector(".assignment-title")?.innerText;
        const assignmentDescription = document.querySelector(".assignment-description")?.innerHTML;

        if (assignmentTitle && assignmentDescription) {
            sendResponse({ title: assignmentTitle, description: assignmentDescription });
        } else {
            sendResponse({ error: "Could not find assignment details on this page." });
        }
        return true; // Indicates that the response is sent asynchronously
    }
});

sidebar.src = chrome.runtime.getURL("sidebar.html");
sidebar.id = "ai-sidebar";
document.body.appendChild(sidebar);
