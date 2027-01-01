const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();

// Add subtle reveals without hiding content when JavaScript or IntersectionObserver is unavailable.
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll(".section-kicker,.intro-grid,.capability-band,.service-card,.principle,.project-tile,.video-layout,.contact-grid").forEach(el=>{el.classList.add("reveal");observer.observe(el)});
}

// Service cards can preselect the enquiry form's service.
document.querySelectorAll("[data-service]").forEach(link=>link.addEventListener("click",()=>{const select=document.querySelector('select[name="service"]');if(select){const option=[...select.options].find(o=>o.text===link.dataset.service);if(option)select.value=option.value}}));

// Enquiry form: WhatsApp hand-off; user reviews and sends the message. No false success state.
document.getElementById("enquiry-form").addEventListener("submit",event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 const message=[
  "Hello LLM Electrical Engineering and Construction, I would like to make a project enquiry.",
  "",
  `Name: ${data.get("name")}`,
  `Phone: ${data.get("phone")}`,
  `Email: ${data.get("email")||"Not provided"}`,
  `Service: ${data.get("service")}`,
  `Project details: ${data.get("description")}`
 ].join("\n");
 const url="https://wa.me/27610360332?text="+encodeURIComponent(message);
 window.open(url,"_blank","noopener");
 document.getElementById("form-note").textContent="WhatsApp has been opened with your enquiry. Review the details and press Send in WhatsApp to submit it to LLM.";
});

// Portfolio image lightbox.
const lightbox=document.getElementById("lightbox"),lightboxImage=lightbox.querySelector("img");
document.querySelectorAll("[data-lightbox]").forEach(link=>link.addEventListener("click",event=>{event.preventDefault();lightboxImage.src=link.href;lightboxImage.alt=link.querySelector("img").alt;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false")}));
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");lightboxImage.src=""}
lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox()});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeLightbox()});

// Configure the YouTube embed by replacing the placeholder below with the real video ID.
const YOUTUBE_VIDEO_ID="VIDEO_ID";
if(YOUTUBE_VIDEO_ID && YOUTUBE_VIDEO_ID!=="VIDEO_ID"){
 const frame=document.getElementById("company-video");
 frame.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(YOUTUBE_VIDEO_ID)}?rel=0`;
 document.getElementById("video-placeholder").style.display="none";
}else{
 document.getElementById("company-video").style.display="none";
}
