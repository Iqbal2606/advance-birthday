
/* ==================================
   PASSWORD PROTECTION
================================== */

function unlockWebsite() {

    const password =
        document.getElementById("password").value;

    if (password === "0408") {

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("mainWebsite").style.display = "block";

        window.scrollTo(0, 0);

        startPetals();

        updateCountdown();

        showDailyMessage();

    } else {

        document.getElementById("error").innerText =
            "Wrong password! Try again, sweetheart ❤️";

    }

}


/* ENTER KEY */

document.getElementById("password").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            unlockWebsite();
        }

    }
);


/* ==================================
   BIRTHDAY COUNTDOWN
================================== */

// CHANGE THIS DATE IF NECESSARY.
// Format: Year, Month (0 = January), Day, Hour

const birthdayDate = new Date(2026, 11, 28, 0, 0, 0);

function updateCountdown() {

    const now = new Date();

    const difference = birthdayDate - now;

    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        document.getElementById("giftMessage").innerText =
            "It's your birthday! Your surprise is ready! ❤️";

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").innerText = days;

    document.getElementById("hours").innerText = hours;

    document.getElementById("minutes").innerText = minutes;

    document.getElementById("seconds").innerText = seconds;

}

setInterval(updateCountdown, 1000);


/* ==================================
   DAILY ROMANTIC MESSAGES
================================== */

const messages = [

    "Day 9 ❤️ Only nine days left! Every day brings me closer to celebrating you.",

    "Day 8 🌷 If I could give you one thing, it would be the ability to see yourself through my eyes.",

    "Day 7 💗 Your smile is my favourite thing in this world.",

    "Day 6 🍫 You are sweeter than every KitKat in the world!",

    "Day 5 ❤️ I hope your dreams become bigger and your happiness never ends.",

    "Day 4 🌸 You make ordinary moments feel extraordinary.",

    "Day 3 💌 Three days left! I have so much love waiting to be shown.",

    "Day 2 🎁 Your surprise is almost ready, beautiful!",

    "Day 1 🎂 Tomorrow is all about you! Get ready, my love!",

    "HAPPY BIRTHDAY, MY LOVE! ❤️🌷🍫 You deserve the whole universe!"
];

let messageIndex = 0;

function showDailyMessage() {

    const today = new Date();

    const birthdayStart = new Date(2026, 11, 28);

    const startDate = new Date(birthdayStart);

    startDate.setDate(startDate.getDate() - 9);

    const elapsed = Math.floor(
        (today - startDate) / (1000 * 60 * 60 * 24)
    );

    messageIndex = Math.max(0, Math.min(9, elapsed));

    document.getElementById("dailyMessage").innerText =
        messages[messageIndex];

}

function nextMessage() {

    messageIndex = (messageIndex + 1) % messages.length;

    document.getElementById("dailyMessage").innerText =
        messages[messageIndex];

}


/* ==================================
   BIRTHDAY GIFT UNLOCK
================================== */

function openGift() {

    const now = new Date();

    if (now >= birthdayDate) {

        document.getElementById("birthdaySurprise").style.display =
            "block";

        document.getElementById("giftMessage").innerText =
            "Your birthday surprise is finally here! ❤️";

        document.getElementById("giftButton").innerText =
            "Your Gift Is Open! 💝";

        document.getElementById("birthdaySurprise").scrollIntoView({
            behavior: "smooth"
        });

        celebrate();

    } else {

        const remaining = Math.ceil(
            (birthdayDate - now) / (1000 * 60 * 60 * 24)
        );

        document.getElementById("giftMessage").innerText =
            "Not yet, beautiful! Your surprise unlocks in " +
            remaining + " day(s). 🎁❤️";

    }

}


/* ==================================
   FLOATING FLOWERS AND HEARTS
================================== */

function startPetals() {

    setInterval(function() {

        const petal = document.createElement("div");

        const flowers = [
            "🌷",
            "❤️",
            "🌸",
            "💗",
            "✨",
            "🧿"
        ];

        petal.className = "petal";

        petal.innerText =
            flowers[Math.floor(Math.random() * flowers.length)];

        petal.style.position = "fixed";

        petal.style.top = "-30px";

        petal.style.left = Math.random() * 100 + "vw";

        petal.style.fontSize =
            (15 + Math.random() * 20) + "px";

        petal.style.animation =
            "fall " + (4 + Math.random() * 5) + "s linear";

        petal.style.zIndex = "10";

        document.body.appendChild(petal);

        setTimeout(function() {
            petal.remove();
        }, 9000);

    }, 500);

}


/* ==================================
   BIRTHDAY CELEBRATION
================================== */

function celebrate() {

    for (let i = 0; i < 50; i++) {

        setTimeout(function() {

            const heart = document.createElement("div");

            heart.innerText = "💖";

            heart.style.position = "fixed";

            heart.style.top = "-30px";

            heart.style.left = Math.random() * 100 + "vw";

            heart.style.fontSize = "30px";

            heart.style.animation =
                "fall 4s linear";

            heart.style.zIndex = "100";

            document.body.appendChild(heart);

            setTimeout(function() {
                heart.remove();
            }, 4500);

        }, i * 80);

    }

}
