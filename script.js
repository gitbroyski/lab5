let browserInfo = {
    appName: navigator.appName,
    appVersion: navigator.appVersion,
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine
};

for (let key in browserInfo) {
    localStorage.setItem(key, browserInfo[key]);
}

let storageBlock = document.getElementById("storageInfo");

for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);
    let value = localStorage.getItem(key);

    storageBlock.innerHTML += "<p>" + key + ": " + value + "</p>";
}


fetch("https://jsonplaceholder.typicode.com/posts/10/comments")
.then(function(response) {
    return response.json();
})
.then(function(comments) {
    let commentsContainer = document.getElementById("commentsContainer");
    commentsContainer.innerHTML = "";

    for (let i = 0; i < comments.length; i++) {
        commentsContainer.innerHTML +=
            "<div class='comment'>" +
            "<p>" + comments[i].name + "</p>" +
            "<p>" + comments[i].body + "</p>" +
            "</div>";
    }
});


let modal = document.getElementById("feedbackModal");
let closeModal = document.getElementById("closeModal");

setTimeout(function() {
    modal.style.display = "block";
}, 60000);

closeModal.onclick = function() {
    modal.style.display = "none";
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};


let themeButton = document.getElementById("themeToggle");

function setThemeByTime() {
    let hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
        document.body.className = "light-theme";
    } else {
        document.body.className = "dark-theme";
    }
}

setThemeByTime();

themeButton.onclick = function() {
    if (document.body.className == "light-theme") {
        document.body.className = "dark-theme";
    } else {
        document.body.className = "light-theme";
    }
};