let menu_item = document.querySelector("#menu-item")
let talk_item = document.querySelector("#talk-item")
let studio_namma_item = document.querySelector("#studio-namma-item")
let dark_mode_item = document.querySelector("#dark-mode-item")

let hero_video_container = document.querySelector(".cursor-follower")


// =========================
// NAVBAR HOVER
// =========================

menu_item.addEventListener("mouseenter", () => {
    menu_item.textContent = "OPEN"
})

menu_item.addEventListener("mouseleave", () => {
    menu_item.textContent = "MENU"
})


talk_item.addEventListener("mouseenter", () => {
    talk_item.textContent = "CONTACT ME"
})

talk_item.addEventListener("mouseleave", () => {
    talk_item.textContent = "LET'S TALK!"
})


studio_namma_item.addEventListener("mouseenter", () => {
    studio_namma_item.textContent = "STUDIO NAMMA"
})

studio_namma_item.addEventListener("mouseleave", () => {
    studio_namma_item.textContent = "STUDIO NAMMA"
})


dark_mode_item.addEventListener("mouseenter", () => {
    dark_mode_item.textContent = "DARK MODE"
})

dark_mode_item.addEventListener("mouseleave", () => {
    dark_mode_item.textContent = "DARK MODE"
})


// =========================
// CURSOR FOLLOWER
// =========================

document.addEventListener("mousemove", (e) => {

    hero_video_container.style.top = `${e.clientY}px`
    hero_video_container.style.left = `${e.clientX}px`

})

// =========================
// PROJECT VIDEO HOVER
// =========================

const projectCards = document.querySelectorAll(".project-card")

projectCards.forEach((card) => {

    const video = card.querySelector("video")

    // Ensure video is muted for autoplay
    if (video) {
        video.muted = true
        video.playsInline = true
    }

    card.addEventListener("mouseenter", () => {

        if (!video) return

        // Show the video
        video.style.opacity = "1"
        video.style.visibility = "visible"

        // Play
        const playPromise = video.play()

        if (playPromise !== undefined) {
            playPromise.catch((error) => {
                console.log("PROJECT VIDEO PLAY ERROR:", error)
            })
        }

    })


    card.addEventListener("mouseleave", () => {

        if (!video) return

        // Stop video
        video.pause()

        // Reset only after it has loaded
        if (video.readyState >= 1) {
            video.currentTime = 0
        }

        // Hide video
        video.style.opacity = "0"
        video.style.visibility = "hidden"

    })

})

// =========================
// SERVICE VIDEO HOVER
// =========================

const serviceItems = document.querySelectorAll(".service-item")

serviceItems.forEach((item) => {

    const video = item.querySelector(".service-video video")

    // Ensure video is muted for autoplay
    if (video) {
        video.muted = true
        video.playsInline = true
        video.loop = true
    }

    item.addEventListener("mouseenter", () => {

        if (!video) return

        // Play video
        const playPromise = video.play()

        if (playPromise !== undefined) {
            playPromise.catch((error) => {
                console.log("SERVICE VIDEO PLAY ERROR:", error)
            })
        }

    })

    item.addEventListener("mouseleave", () => {

        if (!video) return

        // Pause video
        video.pause()

        // Reset only after it has loaded
        if (video.readyState >= 1) {
            video.currentTime = 0
        }

    })

})


// =========================
// FINAL FOOTER CLOCK
// =========================

const siteClock = document.querySelector("#site-clock")

function updateSiteClock() {

    if (!siteClock) return

    const now = new Date()

    const hours = String(now.getHours()).padStart(2, "0")
    const minutes = String(now.getMinutes()).padStart(2, "0")
    const seconds = String(now.getSeconds()).padStart(2, "0")

    siteClock.textContent =
        `${hours}:${minutes}:${seconds}`
}

updateSiteClock()

setInterval(updateSiteClock, 1000)

// =========================
// HERO VIDEO FOLLOW CURSOR
// =========================

const hero = document.querySelector(".hero-container")
const heroPreview = document.querySelector(".hero-preview")
const heroPreviewVideo = heroPreview?.querySelector("video")

hero?.addEventListener("mouseenter", () => {

    heroPreview.style.opacity = "1"

    heroPreviewVideo?.play()

})

hero?.addEventListener("mousemove", (e) => {

    heroPreview.style.left = `${e.clientX + 25}px`
    heroPreview.style.top = `${e.clientY + 25}px`

})

hero?.addEventListener("mouseleave", () => {

    heroPreview.style.opacity = "0"

    heroPreviewVideo?.pause()

})
 

// ========================================
// DETAIL / PLAYGROUND IMAGE POP EFFECT
// ========================================

const detailTrigger = document.querySelector(".detail-trigger")
const playgroundTrigger = document.querySelector(".playground-trigger")

const detailImages = [
    "https://cdn.prod.website-files.com/679cb9cacf00799ba4b4c985/68d143844e199c5fe25893c6_Details%201.webp",
    "https://cdn.prod.website-files.com/679cb9cacf00799ba4b4c985/68d14384921ac39670293bad_Details2.webp",
    "https://cdn.prod.website-files.com/679cb9cacf00799ba4b4c985/68d14384e95f535d6ce77d4f_Details3.webp",
    "https://cdn.prod.website-files.com/679cb9cacf00799ba4b4c985/68d14384e6539b091e5c0c8b_Details4.webp",
    "https://cdn.prod.website-files.com/679cb9cacf00799ba4b4c985/68d14384b8a083b5d518278d_Details5.webp"
]


let detailImageIndex = 0
let detailPopInterval = null
let detailMouseX = 0
let detailMouseY = 0


// Different positions + rotations
const detailPositions = [
    {
        x: 0,
        y: 0,
        width: 240,
        height: 350,
        rotation: 20,
        startRotation:  -25
    },
    {
        x: 0,
        y: 0,
        width: 340,
        height: 220,
        rotation: -20,
        startRotation: 25
    },
    {
        x: 0,
        y: 0,
        width: 260,
        height: 330,
        rotation: 18,
        startRotation: 20
    },
    {
        x: 0,
        y: 0,
        width: 320,
        height: 240,
        rotation: -19,
        startRotation: 20
    },
    {
        x: 0,
        y: 0,
        width: 220,
        height: 330,
        rotation: 16,
        startRotation: 20
    }
]


function createDetailImage() {

    if (!detailTrigger) return


    const image = document.createElement("img")

    image.className = "detail-pop-image"

    image.src = detailImages[detailImageIndex]

    const position =
        detailPositions[detailImageIndex]


        image.style.setProperty(
    "--width",
    `${position.width}px`
)

image.style.setProperty(
    "--height",
    `${position.height}px`
)


    image.style.left =
        `${detailMouseX + position.x}px`

    image.style.top =
        `${detailMouseY + position.y}px`


    image.style.setProperty(
        "--rotation",
        `${position.rotation}deg`
    )

    image.style.setProperty(
        "--start-rotation",
        `${position.startRotation}deg`
    )


    document.body.appendChild(image)


    detailImageIndex++

    if (detailImageIndex >= detailImages.length) {
        detailImageIndex = 0
    }


    // Remove image after animation

    setTimeout(() => {

        image.classList.add("fade-out")

        setTimeout(() => {
            image.remove()
        }, 500)

    }, 900)
}



// ========================================
// MOUSE POSITION
// ========================================

document.addEventListener("mousemove", (e) => {

    detailMouseX = e.clientX
    detailMouseY = e.clientY

})


// ========================================
// START POPPING
// ========================================

function startDetailImages() {

    if (detailPopInterval) return


    // First image immediately

    createDetailImage()


    // Continue infinitely while hovering

    detailPopInterval = setInterval(() => {

        createDetailImage()

    }, 320)

}


// ========================================
// STOP POPPING
// ========================================

function stopDetailImages() {

    clearInterval(detailPopInterval)

    detailPopInterval = null

}


// ========================================
// DETAIL
// ========================================

detailTrigger?.addEventListener(
    "mouseenter",
    startDetailImages
)

detailTrigger?.addEventListener(
    "mouseleave",
    stopDetailImages
)


// ========================================
// PLAYGROUND
// ========================================

playgroundTrigger?.addEventListener(
    "mouseenter",
    startDetailImages
)

playgroundTrigger?.addEventListener(
    "mouseleave",
    stopDetailImages
)