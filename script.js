/* =====================================
   MY LITTLE DAY
===================================== */


/* =====================================
   DATA
===================================== */

let moments = JSON.parse(
    localStorage.getItem("myLittleDayMoments")
) || [];


let selectedCategory = {
    name: "Morning",
    icon: "☀️"
};


let selectedGif = null;
let selectedPhoto = null;


/* =====================================
   GIF DATA
===================================== */

const gifs = [

    {
        name: "Morning",
        url: "https://media.giphy.com/media/Rt3h03l3NpjuWSaQQr/giphy.gif"
    },

    {
        name: "Sleep",
        url: "https://media.giphy.com/media/5vhAdcO2LNHqrbs8s1/giphy.gif"
    },

    {
        name: "Coffee",
        url: "https://media.giphy.com/media/1oKjCzdnatyyMxkdxF/giphy.gif"
    },

    {
        name: "Study",
        url: "https://media.giphy.com/media/fHucogvrqX63FAZBpH/giphy.gif"
    },

    {
        name: "Coding",
        url: "https://media.giphy.com/media/d7q6dOBu0gN0NMe3J0/giphy.gif"
    },

    {
        name: "Friends",
        url: "https://media.giphy.com/media/Zvx1bcstboVm1vRIK3/giphy.gif"
    },

    {
        name: "Shopping",
        url: "https://media.giphy.com/media/RZs5UloM8YHLnWEMhT/giphy.gif"
    },

    {
        name: "Travel",
        url: "https://media.giphy.com/media/RpFGpbMIH333XRmJHH/giphy.gif"
    },

    {
        name: "Music",
        url: "https://media.giphy.com/media/QmEWhkczLflLFce00Y/giphy.gif"
    },

    {
        name: "Gaming",
        url: "https://media.giphy.com/media/CzDoLGA3zkkV7TM19v/giphy.gif"
    },

    {
        name: "Relax",
        url: "https://media.giphy.com/media/dn14QUOMlyvBIyzyxc/giphy.gif"
    },

    {
        name: "Night",
        url: "https://media.giphy.com/media/GIV1N931klvaLU6ZMq/giphy.gif"
    }

];


/* =====================================
   DOM
===================================== */

const modal =
    document.getElementById("modal");

const timeline =
    document.getElementById("timeline");

const emptyJournal =
    document.getElementById("emptyJournal");

const gifGrid =
    document.getElementById("gifGrid");

const categoryGrid =
    document.getElementById("categoryGrid");

const momentPhoto =
    document.getElementById("momentPhoto");

const imagePreview =
    document.getElementById("imagePreview");


/* =====================================
   INITIALIZE
===================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupCategories();

        setupGifs();

        setupPhotoPreview();

        updateDate();

        renderMoments();

        updateStats();

    }
);


/* =====================================
   DATE
===================================== */

function updateDate() {

    const today = new Date();

    const options = {
        month: "long",
        day: "numeric",
        year: "numeric"
    };

    const formatted =
        today.toLocaleDateString(
            "en-US",
            options
        );


    const homeDate =
        document.getElementById("homeDate");

    const journalDate =
        document.getElementById("journalDate");


    if (homeDate) {
        homeDate.textContent =
            formatted.toUpperCase();
    }


    if (journalDate) {
        journalDate.textContent =
            formatted;
    }

}


/* =====================================
   NAVIGATION
===================================== */

function showHome() {

    document
        .getElementById("homePage")
        .classList.remove("hidden");

    document
        .getElementById("journalPage")
        .classList.add("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function showJournal() {

    document
        .getElementById("homePage")
        .classList.add("hidden");

    document
        .getElementById("journalPage")
        .classList.remove("hidden");

    renderMoments();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   MODAL
===================================== */

function openModal() {

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

    resetModal();

}


/* Close modal when clicking outside */

modal.addEventListener(
    "click",
    function (event) {

        if (event.target === modal) {
            closeModal();
        }

    }
);


/* =====================================
   RESET MODAL
===================================== */

function resetModal() {

    document.getElementById(
        "momentTime"
    ).value = "09:00";


    document.getElementById(
        "momentTitle"
    ).value = "";


    document.getElementById(
        "momentStory"
    ).value = "";


    selectedCategory = {
        name: "Morning",
        icon: "☀️"
    };


    selectedGif = null;

    selectedPhoto = null;


    document
        .querySelectorAll(".category")
        .forEach(button => {

            button.classList.remove("active");

        });


    const firstCategory =
        document.querySelector(".category");

    if (firstCategory) {
        firstCategory.classList.add("active");
    }


    document
        .querySelectorAll(".gif-option")
        .forEach(button => {

            button.classList.remove("selected");

        });


    momentPhoto.value = "";

    imagePreview.innerHTML = "";

    imagePreview.classList.remove("show");

}


/* =====================================
   CATEGORIES
===================================== */

function setupCategories() {

    const buttons =
        document.querySelectorAll(".category");


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                buttons.forEach(item => {
                    item.classList.remove("active");
                });


                button.classList.add("active");


                selectedCategory = {

                    name:
                        button.dataset.category,

                    icon:
                        button.dataset.icon

                };

            }
        );

    });

}


/* =====================================
   GIFS
===================================== */

function setupGifs() {

    gifGrid.innerHTML = "";


    gifs.forEach((gif, index) => {

        const button =
            document.createElement("button");


        button.type = "button";

        button.className = "gif-option";


        button.dataset.gif =
            gif.url;


        button.title =
            gif.name;


        const image =
            document.createElement("img");


        image.src = gif.url;

        image.alt =
            `${gif.name} cute GIF`;


        /*
           If a GIF doesn't load,
           hide the broken image instead
           of showing a broken icon.
        */

        image.onerror = function () {

            this.style.display = "none";

            button.style.background =
                "linear-gradient(135deg,#fff0f3,#ffe1e8)";

        };


        button.appendChild(image);


        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".gif-option")
                    .forEach(item => {

                        item.classList.remove(
                            "selected"
                        );

                    });


                button.classList.add(
                    "selected"
                );


                selectedGif =
                    gif.url;

            }
        );


        gifGrid.appendChild(button);

    });

}


/* =====================================
   PHOTO PREVIEW
===================================== */

function setupPhotoPreview() {

    momentPhoto.addEventListener(
        "change",
        function () {

            const file =
                this.files[0];


            if (!file) {

                selectedPhoto = null;

                imagePreview.innerHTML = "";

                imagePreview.classList.remove(
                    "show"
                );

                return;
            }


            const reader =
                new FileReader();


            reader.onload = function (event) {

                selectedPhoto =
                    event.target.result;


                imagePreview.innerHTML = `

                    <img
                        src="${selectedPhoto}"
                        alt="Selected photo">

                `;


                imagePreview.classList.add(
                    "show"
                );

            };


            reader.readAsDataURL(file);

        }
    );

}


/* =====================================
   ADD MOMENT
===================================== */

function addMoment() {

    const time =
        document.getElementById(
            "momentTime"
        ).value;


    const title =
        document.getElementById(
            "momentTitle"
        ).value.trim();


    const story =
        document.getElementById(
            "momentStory"
        ).value.trim();


    if (!title) {

        alert(
            "Give your little moment a name ♡"
        );

        return;

    }


    const moment = {

        id: Date.now(),

        time:
            time || "09:00",

        category:
            selectedCategory.name,

        icon:
            selectedCategory.icon,

        title:
            title,

        story:
            story ||
            "Just a little moment from my day. ♡",

        gif:
            selectedGif,

        photo:
            selectedPhoto,

        createdAt:
            new Date().toISOString()

    };


    moments.push(moment);


    saveMoments();


    closeModal();


    showJournal();

}


/* =====================================
   SAVE
===================================== */

function saveMoments() {

    localStorage.setItem(
        "myLittleDayMoments",
        JSON.stringify(moments)
    );

}


/* =====================================
   RENDER MOMENTS
===================================== */

function renderMoments() {

    timeline.innerHTML = "";


    if (moments.length === 0) {

        emptyJournal.style.display =
            "block";

        document
            .querySelector(".timeline-add")
            .style.display = "none";

        return;

    }


    emptyJournal.style.display =
        "none";


    document
        .querySelector(".timeline-add")
        .style.display = "block";


    const sorted =
        [...moments].sort(
            (a, b) =>
                timeToMinutes(a.time)
                -
                timeToMinutes(b.time)
        );


    sorted.forEach(moment => {

        const item =
            document.createElement("article");


        item.className =
            "timeline-item";


        item.innerHTML = `

            <div class="timeline-time">
                ${formatTime(moment.time)}
            </div>


            <div class="timeline-dot"></div>


            <div class="timeline-card">

                <div class="timeline-card-top">

                    <div>

                        <div class="timeline-category">

                            ${moment.icon}
                            ${escapeHTML(moment.category)}

                        </div>

                        <h3>
                            ${escapeHTML(moment.title)}
                        </h3>

                    </div>


                    <button
                        class="delete-moment"
                        onclick="deleteMoment(${moment.id})"
                        title="Delete moment">

                        ×

                    </button>

                </div>


                <p>
                    ${escapeHTML(moment.story)}
                </p>


                ${
                    moment.gif
                    ?
                    `
                    <div class="timeline-gif">

                        <img
                            src="${moment.gif}"
                            alt="Cute GIF"
                            onerror="this.parentElement.style.display='none';">

                    </div>
                    `
                    :
                    ""
                }


                ${
                    moment.photo
                    ?
                    `
                    <img
                        class="timeline-photo"
                        src="${moment.photo}"
                        alt="Memory photo">

                    `
                    :
                    ""
                }

            </div>

        `;


        timeline.appendChild(item);

    });

}


/* =====================================
   DELETE
===================================== */

function deleteMoment(id) {

    const confirmed =
        confirm(
            "Delete this little memory? ♡"
        );


    if (!confirmed) {
        return;
    }


    moments =
        moments.filter(
            moment =>
                moment.id !== id
        );


    saveMoments();

    renderMoments();

    updateStats();

}


/* =====================================
   STATS
===================================== */

function updateStats() {

    const momentsCount =
        moments.length;


    const photosCount =
        moments.filter(
            moment => moment.photo
        ).length;


    const gifsCount =
        moments.filter(
            moment => moment.gif
        ).length;


    document.getElementById(
        "homeMomentCount"
    ).textContent =
        momentsCount;


    document.getElementById(
        "homePhotoCount"
    ).textContent =
        photosCount;


    document.getElementById(
        "homeGifCount"
    ).textContent =
        gifsCount;

}


/* =====================================
   TIME HELPERS
===================================== */

function timeToMinutes(time) {

    const [hours, minutes] =
        time.split(":").map(Number);

    return (
        hours * 60 +
        minutes
    );

}


function formatTime(time) {

    const [hours, minutes] =
        time.split(":").map(Number);


    const date =
        new Date();


    date.setHours(
        hours,
        minutes
    );


    return date.toLocaleTimeString(
        "en-US",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


/* =====================================
   ESCAPE HTML
===================================== */

function escapeHTML(text) {

    const div =
        document.createElement("div");


    div.textContent =
        text;


    return div.innerHTML;

}


/* =====================================
   REPLAY
===================================== */

let replayIndex = 0;
let replayTimer = null;


function replayDay() {

    if (moments.length === 0) {

        alert(
            "Add some moments first ♡"
        );

        return;

    }


    const replayScreen =
        document.getElementById(
            "replayScreen"
        );


    const replayContent =
        document.getElementById(
            "replayContent"
        );


    const sorted =
        [...moments].sort(
            (a, b) =>
                timeToMinutes(a.time)
                -
                timeToMinutes(b.time)
        );


    replayIndex = 0;


    replayContent.innerHTML = "";


    sorted.forEach((moment, index) => {

        const item =
            document.createElement("div");


        item.className =
            "replay-item";


        item.innerHTML = `

            <div class="replay-time">

                ${moment.icon}

                ${formatTime(moment.time)}

                ·

                ${escapeHTML(moment.category)}

            </div>


            <h2>
                ${escapeHTML(moment.title)}
            </h2>


            <p>
                ${escapeHTML(moment.story)}
            </p>


            ${
                moment.gif
                ?
                `
                <img
                    class="replay-gif"
                    src="${moment.gif}"
                    alt="Moment GIF">

                `
                :
                ""
            }


            ${
                moment.photo
                ?
                `
                <img
                    class="replay-photo"
                    src="${moment.photo}"
                    alt="Memory photo">

                `
                :
                ""
            }


            <button
                class="primary-button replay-next"
                onclick="nextReplay()">

                ${index === sorted.length - 1
                    ? "Finish ♡"
                    : "Next moment →"}

            </button>

        `;


        replayContent.appendChild(item);

    });


    replayScreen.classList.add("show");


    document.body.style.overflow =
        "hidden";


    showReplayItem();

}


function showReplayItem() {

    const items =
        document.querySelectorAll(
            ".replay-item"
        );


    items.forEach(item => {
        item.classList.remove("show");
    });


    if (items[replayIndex]) {

        items[replayIndex]
            .classList.add("show");

    }

}


function nextReplay() {

    const items =
        document.querySelectorAll(
            ".replay-item"
        );


    replayIndex++;


    if (
        replayIndex >=
        items.length
    ) {

        closeReplay();

        return;

    }


    showReplayItem();

}


function closeReplay() {

    const replayScreen =
        document.getElementById(
            "replayScreen"
        );


    replayScreen.classList.remove(
        "show"
    );


    document.body.style.overflow =
        "";

}


/* =====================================
   ESCAPE KEY
===================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            if (
                modal.classList.contains(
                    "show"
                )
            ) {

                closeModal();

            }


            if (
                document
                    .getElementById(
                        "replayScreen"
                    )
                    .classList.contains(
                        "show"
                    )
            ) {

                closeReplay();

            }

        }

    }
);