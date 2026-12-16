/* ===== EDIT THIS SECTION: your gym's details ===== */
const CONFIG = {
    phone: "919887826473", // India country code +10-digit mobile number
    plans: [ // e.g. { name: "Monthly", price: "₹1,500", note: "Weights + cardio" }
    ],
    timings: [
        { days: "Morning", hours: "5:30 AM – 10:00 AM" },
        { days: "Evening", hours: "5:00 PM – 9:00 PM" }
    ],
    galleryMax: 3 // looks for images/gallery-1.jpg … gallery-3.jpg
};
/* ================================================ */

const $ = (s, r = document) => r.querySelector(s);

// Photos that are missing simply disappear and the gradient placeholder shows
document.querySelectorAll(".arch img").forEach(img => img.addEventListener("error", () => img.remove()));

// Phone / WhatsApp
if (CONFIG.phone) {
    const wa = $("[data-whatsapp]"),
        call = $("[data-call]");
    wa.href = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent("Hi, I want to know about Singodiya Fitness.")}`;
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.hidden = false;
    call.href = `tel:+${CONFIG.phone}`;
    call.textContent = "Call 9887826473";
    call.hidden = false;
}

// Plans and timings
if (CONFIG.plans.length || CONFIG.timings.length) {
    $("#plans").hidden = false;
    $("[data-plans-link]").hidden = false;
    $("#plansGrid").innerHTML = CONFIG.plans.map(p =>
        `<div class="plan"><h3>${p.name}</h3><b>${p.price}</b><span>${p.note || ""}</span></div>`).join("");
    $("#timingsList").innerHTML = CONFIG.timings.map(t =>
        `<li><span>${t.days}</span><strong>${t.hours}</strong></li>`).join("");
}

// Gallery: show only the photos that exist
const grid = $("#galleryGrid"),
    box = $("#lightbox"),
    boxImg = $("img", box);
let found = 0;
for (let i = 1; i <= CONFIG.galleryMax; i++) {
    const src = `images/gallery-${i}.jpg`,
        probe = new Image();
    probe.onload = () => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", `View gym photo ${i}`);
        b.innerHTML = `<img src="${src}" alt="Singodiya Fitness gym photo ${i}" loading="lazy">`;
        b.onclick = () => {
            boxImg.src = src;
            box.showModal();
        };
        grid.appendChild(b);
        if (!found++) {
            $("#gallery").hidden = false;
            $("[data-gallery-link]").hidden = false;
        }
    };
    probe.src = src;
}
$("#lbClose").onclick = () => box.close();
box.addEventListener("click", e => { if (e.target === box) box.close(); });

$("#year").textContent = new Date().getFullYear();