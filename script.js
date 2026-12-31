const projects = {
  encon: {
    kicker: "Professional internship · Encon Pharma",
    title: "Cold-Chain Operations Portal",
    summary:
      "A complete serverless application for recording temperature readings, identifying excursions and triggering event-driven alerts.",
    cover: "./assets/images/encon-care-logo.webp",
    coverAlt: "Encon Pharma logo",
    status: "Completed",
    period: "Aug–Sep 2026",
    focus: "Cloud · Full stack · IaC",
    story:
      "During a six-week IT internship, I progressed from individual development exercises to designing, building, testing and publicly deploying a complete cold-chain portal. I was mentored by the Head of Software Engineering and worked alongside regional and offshore developers in a professional Agile environment.",
    points: [
      "Built Node.js AWS Lambda functions and a REST API through API Gateway, with DynamoDB handling cold-chain reading data.",
      "Created an event-driven alert flow using SNS, SQS and Lambda, including retries, idempotency protection and a dead-letter queue.",
      "Rebuilt the backend with Terraform, including IAM, CloudWatch, remote state in S3, DynamoDB locking and a reusable module.",
      "Added Jest tests and an automated deployment gate that prevented Terraform deployment when tests failed.",
      "Built the frontend with Next.js, TypeScript, Tailwind CSS and TanStack Query, then deployed it through AWS Amplify.",
      "Presented the final system to the wider development team and gained exposure to Encon's real architecture, environments and development workflow."
    ],
    video: "./assets/videos/encon-demo.mp4",
    gallery: [
      { src: "./assets/images/encon-workspace.webp", alt: "Encon development workspace", caption: "The professional development environment during the internship." },
      { src: "./assets/images/encon-sign.webp", alt: "Encon Pharma office sign", caption: "Encon Pharma — the setting for the six-week internship." }
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/Umarhuss2234/Encon-Project" }
    ]
  },
  groot: {
    kicker: "Bradford Agentic AI Hackathon · Award winner",
    title: "Groot AI Interview Platform",
    summary:
      "A tailored, real-time mock interview experience built in one hackathon — and winner of the Best Use of ElevenLabs award.",
    cover: "./assets/images/groot-event-poster.webp",
    coverAlt: "Bradford Agentic AI Hackathon event poster",
    status: "Completed · Award winner",
    period: "3 October 2026",
    focus: "Agentic AI · Voice · Product",
    story:
      "At the Bradford Agentic AI Hackathon at the University of Bradford, our team built Groot: an AI mock interview platform that turns a CV and job description into a tailored voice interview. I helped develop, test and present the idea before pitching it to around 120 attendees and four judges.",
    points: [
      "Used the candidate's CV, job description and interview context to create a tailored mock interview.",
      "Integrated an ElevenLabs voice agent capable of asking real-time questions, follow-ups and challenges based on supplied information.",
      "Designed the flow from interview setup and preparation through the live interview and post-interview feedback.",
      "Provided scoring, answer feedback, areas for improvement and progress tracking across interview rounds.",
      "Tested whether the agent referred back to the candidate data and questioned exaggerated or inconsistent claims.",
      "Pitched the final product to the room; the project won Best Use of ElevenLabs."
    ],
    video: "./assets/videos/groot-demo.mp4",
    gallery: [
      { src: "./assets/images/groot-planning.webp", alt: "The Groot team planning the product", caption: "Planning the product flow and interview experience." },
      { src: "./assets/images/groot-building.webp", alt: "The Groot team developing the application", caption: "Building the application during the hackathon." },
      { src: "./assets/images/groot-testing.webp", alt: "Testing the Groot application", caption: "Testing the interview workflow and AI response behaviour." },
      { src: "./assets/images/groot-event.webp", alt: "Bradford Agentic AI Hackathon attendees", caption: "The Bradford Agentic AI Hackathon at the University of Bradford." }
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/Umarhuss2234/Hackerthon_Projects" }
    ]
  },
  webhub: {
    kicker: "BTEC Unit 6 · Where the journey began",
    title: "WebHub — My First Website",
    summary:
      "My first coding experience: a multi-page website planned, documented and hand-coded for a college web-development unit.",
    cover: "./assets/images/webhub-homepage.webp",
    coverAlt: "The WebHub website homepage",
    status: "Completed",
    period: "College project",
    focus: "HTML · CSS · JavaScript · PHP",
    story:
      "WebHub was the first website I ever designed and developed, completed for Unit 6: Website Development during my BTEC Level 3 National Extended Diploma in Information Technology. Learning through W3Schools and video tutorials, I turned a blank folder into a working multi-page website — and discovered that I wanted to pursue technology as a career.",
    points: [
      "Planned and documented the website before writing the implementation by hand.",
      "Created pages for courses, available jobs, contact information and online applications.",
      "Built the visual interface and navigation using HTML and CSS.",
      "Added interactive behaviour and form validation with JavaScript.",
      "Used PHP for the form-handling element of the original project.",
      "Deployed the finished static website through GitHub Pages."
    ],
    video: null,
    visualLink: {
      src: "./assets/images/webhub-homepage.webp",
      alt: "WebHub homepage",
      href: "https://umarhuss2234.github.io/Collage-Project/",
      label: "Visit the live WebHub website"
    },
    gallery: [],
    links: [
      { label: "Open live website", href: "https://umarhuss2234.github.io/Collage-Project/" },
      { label: "View GitHub repository", href: "https://github.com/Umarhuss2234/Collage-Project" }
    ]
  },
  mirfield: {
    kicker: "First real cybersecurity project · Local business",
    title: "Mirfield Auto Spares Website Security",
    summary:
      "Strengthening a local company's existing PHP website through secure backups, vulnerability assessment and practical security improvements.",
    cover: "./assets/images/mirfield-auto-spares-logo.png",
    coverAlt: "Mirfield Automotive Spares company logo",
    status: "Ongoing security project",
    period: "2026 · Ongoing",
    focus: "Web security · PHP · Secure coding",
    story:
      "This is my first real cybersecurity project. My main responsibility was to improve the security of Mirfield Automotive Spares' existing website, protect sensitive information, create recoverable backups and perform security testing to identify potential vulnerabilities. I did not redesign the website; a separate team is expected to modernise its older design later. I would like to return to the project in the future with more industry experience and knowledge so I can strengthen it further.",
    points: [
      "Created full backups through GoDaddy cPanel and kept recoverable copies before making security changes.",
      "Reviewed the existing PHP application for access-control, upload-handling, input-validation and database-query weaknesses.",
      "Hardened administrator access by removing an insecure fallback and enforcing authenticated sessions and permissions.",
      "Added safer file-upload controls, including file-type checks, size limits, random filenames and execution restrictions.",
      "Replaced vulnerable SQL query construction with parameterised queries and stricter input validation.",
      "Documented the findings, fixes and future improvements so the project can continue as my cybersecurity knowledge develops."
    ],
    video: null,
    gallery: [],
    links: [
      { label: "Open company website", href: "https://mirfieldautospares.co.uk/" },
      { label: "View GitHub repository", href: "https://github.com/Umarhuss2234/Cybersecurity-Project-MirfieldAutoSparesLTD-Website" }
    ],
  },
  honeypot: {
    kicker: "Independent cybersecurity project · Cloud security",
    title: "Pot of Greed — AWS Honeypot",
    summary:
      "An AWS-hosted honeypot that collected approximately 1,000 events from real-world network activity, developing my skills in threat monitoring and log analysis.",
    cover: "./assets/images/honeypot-cover.webp",
    coverAlt: "Honeypot cyber security illustration",
    status: "Completed",
    period: "December 2026",
    focus: "AWS · Linux · SIEM · Threat monitoring",
    story:
      "I wanted to go beyond simulated cybersecurity exercises and understand what happens when services are exposed to the internet. I built Pot of Greed, an AWS-hosted honeypot named after the Yu-Gi-Oh! card, using a dedicated VirtualBox environment to manage and test the deployment. I used Kibana and raw logs to investigate incoming connections, observe real-world probing and understand how network activity becomes security telemetry. This project strengthened my understanding of cloud security, defensive monitoring and the importance of interpreting evidence accurately.",
    points: [
      "Deployed the honeypot on an Ubuntu EC2 instance within a dedicated AWS VPC, with encrypted storage and security group controls.",
      "Configured key-based SSH access, disabled direct root login and password authentication, restricted management access and limited outbound connections.",
      "Installed and monitored the honeypot platform using Docker, Elasticsearch, Logstash and Kibana.",
      "Validated the logging pipeline through a controlled connection to my own decoy SSH service, comparing raw Cowrie logs with the dashboard.",
      "Analysed approximately 1,000 recorded events, with most activity directed at the SMB decoy, distinguishing recorded events from unique attacks or successful compromises.",
      "Reviewed the real server's authentication logs, then restricted public access and stopped the instance after monitoring."
    ],
    video: "./assets/videos/honeypot-demo.mp4",
    gallery: [
      { src: "./assets/images/honeypot-dashboard.webp", alt: "Pot of Greed monitoring dashboard and project overview", caption: "Live monitoring overview — approximately 1,000 recorded events." },
      { src: "./assets/images/honeypot-ssh-details.webp", alt: "Cowrie SSH client event logs", caption: "Inspecting recorded SSH client details and key exchange information." },
      { src: "./assets/images/honeypot-virtual-machine.webp", alt: "Dedicated VirtualBox virtual machine", caption: "The dedicated virtual machine used to manage and test the AWS deployment." },
      { src: "./assets/images/honeypot-inbound-rules.webp", alt: "AWS security group inbound rules", caption: "Selected decoy service rules, with management access restricted." }
    ],
    links: [
      { label: "View GitHub repository", href: "https://github.com/Umarhuss2234/Honeypot-Project" }
    ]
  }
};

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const dialog = document.querySelector("[data-project-dialog]");
const closeDialogButton = document.querySelector("[data-dialog-close]");
const videoSection = document.querySelector("[data-dialog-video-section]");
const videoHint = document.querySelector("[data-dialog-video-hint]");
const visualLinkSection = document.querySelector("[data-dialog-visual-link-section]");
const visualLink = document.querySelector("[data-dialog-visual-link]");
const visualLinkImage = document.querySelector("[data-dialog-visual-link-image]");
const visualLinkLabel = document.querySelector("[data-dialog-visual-link-label]");
const gallerySection = document.querySelector("[data-dialog-gallery-section]");
const projectVideo = document.querySelector("[data-dialog-video]");
const videoPlayer = document.querySelector("[data-video-player]");
const videoPlay = document.querySelector("[data-video-play]");
const videoCenter = document.querySelector("[data-video-center]");
const videoSeek = document.querySelector("[data-video-seek]");
const videoTime = document.querySelector("[data-video-time]");
const videoVolume = document.querySelector("[data-video-volume]");
const videoMute = document.querySelector("[data-video-mute]");
const videoFullscreen = document.querySelector("[data-video-fullscreen]");
const videoMessage = document.querySelector("[data-video-message]");
let lastTrigger = null;
let videoLoadController = null;
let videoObjectUrl = null;
let playWhenReady = false;
let scrubbing = false;
let lastVolume = 1;

const formatVideoTime = (seconds) => {
  const value = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
};
const syncVideoControls = () => {
  const playing = !projectVideo.paused && !projectVideo.ended;
  videoPlay.textContent = playing ? "Ⅱ" : "▶";
  videoPlay.setAttribute("aria-label", playing ? "Pause video" : "Play video");
  videoCenter.hidden = playing;
  videoCenter.classList.toggle("is-paused", projectVideo.paused && !projectVideo.ended && projectVideo.played.length > 0);
  const duration = Number.isFinite(projectVideo.duration) ? projectVideo.duration : 0;
  videoSeek.max = duration || 1;
  videoSeek.disabled = !duration;
  if (!scrubbing) videoSeek.value = projectVideo.currentTime || 0;
  videoTime.textContent = `${formatVideoTime(scrubbing ? Number(videoSeek.value) : projectVideo.currentTime)} / ${formatVideoTime(duration)}`;
  videoVolume.value = projectVideo.muted ? 0 : projectVideo.volume;
  videoMute.textContent = projectVideo.muted || !projectVideo.volume ? "🔇" : "🔊";
  videoMute.setAttribute("aria-label", projectVideo.muted || !projectVideo.volume ? "Unmute video" : "Mute video");
};
const toggleVideoPlay = () => {
  if (!projectVideo.getAttribute("src")) {
    playWhenReady = !playWhenReady;
    videoMessage.textContent = playWhenReady ? "Loading video…" : "";
    videoMessage.hidden = !playWhenReady;
    return;
  }
  if (!projectVideo.paused) { projectVideo.pause(); return; }
  videoMessage.hidden = true;
  projectVideo.play().catch(() => {
    videoMessage.textContent = "The video could not start. Please try again.";
    videoMessage.hidden = false;
    syncVideoControls();
  });
};
const seekVideo = (time) => {
  if (Number.isFinite(projectVideo.duration) && projectVideo.duration > 0) {
    projectVideo.currentTime = Math.min(projectVideo.duration, Math.max(0, time));
    syncVideoControls();
  }
};
videoPlay.addEventListener("click", toggleVideoPlay);
videoCenter.addEventListener("click", toggleVideoPlay);
projectVideo.addEventListener("click", toggleVideoPlay);
document.querySelector("[data-video-back]").addEventListener("click", () => seekVideo(projectVideo.currentTime - 10));
document.querySelector("[data-video-forward]").addEventListener("click", () => seekVideo(projectVideo.currentTime + 10));
videoSeek.addEventListener("pointerdown", () => { scrubbing = true; videoPlayer.classList.add("is-scrubbing"); });
const finishScrub = () => {
  if (!scrubbing) return;
  const target = Number(videoSeek.value);
  scrubbing = false;
  videoPlayer.classList.remove("is-scrubbing");
  seekVideo(target);
};
window.addEventListener("pointerup", finishScrub);
window.addEventListener("pointercancel", finishScrub);
videoSeek.addEventListener("input", () => { if (scrubbing) syncVideoControls(); else seekVideo(Number(videoSeek.value)); });
videoSeek.addEventListener("change", () => { if (!scrubbing) seekVideo(Number(videoSeek.value)); });
videoVolume.addEventListener("input", () => { const volume = Number(videoVolume.value); if (volume > 0) lastVolume = volume; projectVideo.volume = volume; projectVideo.muted = volume === 0; syncVideoControls(); });
videoMute.addEventListener("click", () => { if (projectVideo.muted || !projectVideo.volume) { projectVideo.volume = lastVolume || 1; projectVideo.muted = false; } else { lastVolume = projectVideo.volume; projectVideo.muted = true; } syncVideoControls(); });
["loadedmetadata", "durationchange", "timeupdate", "play", "pause", "ended", "volumechange", "emptied"].forEach((name) => projectVideo.addEventListener(name, syncVideoControls));
const clearVideo = () => {
  videoLoadController?.abort();
  videoLoadController = null;
  playWhenReady = false;
  scrubbing = false;
  videoPlayer.classList.remove("is-scrubbing");
  projectVideo.pause();
  projectVideo.removeAttribute("src");
  projectVideo.load();
  if (videoObjectUrl) { URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null; }
  videoMessage.hidden = true;
  syncVideoControls();
};
const loadVideo = async (project) => {
  clearVideo();
  projectVideo.poster = project.cover;
  const controller = new AbortController();
  videoLoadController = controller;
  try {
    // A local Blob makes the entire timeline seekable even on hosts that do not serve byte ranges.
    const response = await fetch(project.video, { signal: controller.signal });
    if (!response.ok) throw new Error("Video request failed");
    const blob = await response.blob();
    if (controller.signal.aborted) return;
    videoObjectUrl = URL.createObjectURL(blob.type.startsWith("video/") ? blob : new Blob([blob], { type: "video/mp4" }));
    projectVideo.src = videoObjectUrl;
  } catch (error) {
    if (controller.signal.aborted) return;
    projectVideo.src = project.video;
  }
  projectVideo.load();
  if (playWhenReady) { playWhenReady = false; toggleVideoPlay(); }
};
const syncVideoFullscreen = () => {
  const expanded = document.fullscreenElement === videoPlayer || dialog.classList.contains("video-expanded");
  videoFullscreen.textContent = expanded ? "⤡" : "⛶";
  videoFullscreen.setAttribute("aria-label", expanded ? "Exit fullscreen" : "Fullscreen");
  videoFullscreen.title = expanded ? "Exit fullscreen" : "Fullscreen";
};
const toggleVideoFullscreen = async () => {
  if (dialog.classList.contains("video-expanded")) dialog.classList.remove("video-expanded");
  else if (document.fullscreenElement === videoPlayer) await document.exitFullscreen();
  else {
    try {
      if (!videoPlayer.requestFullscreen) throw new Error("Fullscreen unavailable");
      await videoPlayer.requestFullscreen();
    } catch { dialog.classList.add("video-expanded"); }
  }
  syncVideoFullscreen();
};
videoFullscreen.addEventListener("click", toggleVideoFullscreen);
document.addEventListener("fullscreenchange", syncVideoFullscreen);
videoPlayer.addEventListener("keydown", (event) => {
  if (event.target !== videoPlayer && event.target !== projectVideo) return;
  const actions = { " ": toggleVideoPlay, k: toggleVideoPlay, ArrowLeft: () => seekVideo(projectVideo.currentTime - 10), ArrowRight: () => seekVideo(projectVideo.currentTime + 10), f: toggleVideoFullscreen, m: () => videoMute.click() };
  const action = actions[event.key];
  if (action) { event.preventDefault(); action(); }
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const populateProjectDialog = (project) => {
  document.querySelector("[data-dialog-cover]").src = project.cover;
  document.querySelector("[data-dialog-cover]").alt = project.coverAlt;
  document.querySelector("[data-dialog-kicker]").textContent = project.kicker;
  document.querySelector("[data-dialog-title]").textContent = project.title;
  document.querySelector("[data-dialog-summary]").textContent = project.summary;
  document.querySelector("[data-dialog-status]").textContent = project.status;
  document.querySelector("[data-dialog-period]").textContent = project.period;
  document.querySelector("[data-dialog-focus]").textContent = project.focus;
  document.querySelector("[data-dialog-story]").textContent = project.story;

  const points = document.querySelector("[data-dialog-points]");
  points.replaceChildren(
    ...project.points.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    })
  );

  const links = document.querySelector("[data-dialog-links]");
  links.replaceChildren(
    ...project.links.map((link) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener";
      anchor.innerHTML = `<span>${link.label}</span><span aria-hidden="true">↗</span>`;
      return anchor;
    })
  );

  if (project.video) {
    videoPlayer.hidden = false;
    videoMessage.hidden = true;
    projectVideo.hidden = false;
    videoHint.textContent = "Use the controls to play with sound";
    loadVideo(project);
    videoSection.hidden = false;
  } else {
    videoPlayer.hidden = true;
    clearVideo();
    projectVideo.removeAttribute("poster");
    projectVideo.hidden = true;
    videoHint.textContent = project.videoPending ? "Video coming soon" : "Use the controls to play with sound";
    videoSection.hidden = !project.videoPending;
  }

  if (project.visualLink) {
    visualLink.href = project.visualLink.href;
    visualLinkImage.src = project.visualLink.src;
    visualLinkImage.alt = project.visualLink.alt;
    visualLinkLabel.textContent = project.visualLink.label;
    visualLinkSection.hidden = false;
  } else {
    visualLink.removeAttribute("href");
    visualLinkImage.removeAttribute("src");
    visualLinkImage.alt = "";
    visualLinkLabel.textContent = "";
    visualLinkSection.hidden = true;
  }

  const gallery = document.querySelector("[data-dialog-gallery]");
  gallery.replaceChildren(
    ...project.gallery.map((image) => {
      const figure = document.createElement("figure");
      const img = document.createElement("img");
      const caption = document.createElement("figcaption");
      img.src = image.src;
      img.alt = image.alt;
      img.loading = "lazy";
      caption.textContent = image.caption;
      figure.append(img, caption);
      return figure;
    })
  );
  gallerySection.hidden = project.gallery.length === 0;
};

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => {
    const project = projects[card.dataset.project];
    if (!project) return;
    lastTrigger = card;
    dialog.dataset.project = card.dataset.project;
    populateProjectDialog(project);
    document.body.classList.add("dialog-open");
    dialog.showModal();
    dialog.scrollTop = 0;
    closeDialogButton.focus({ preventScroll: true });
    dialog.scrollTop = 0;
    requestAnimationFrame(() => { if (dialog.open) dialog.scrollTop = 0; });
  });
});

const closeProjectDialog = () => {
  dialog.classList.remove("video-expanded");
  if (document.fullscreenElement === videoPlayer) document.exitFullscreen().catch(() => {});
  syncVideoFullscreen();
  clearVideo();
  dialog.close();
};

closeDialogButton.addEventListener("click", closeProjectDialog);

dialog.addEventListener("click", (event) => {
  if (event.target !== dialog || document.fullscreenElement || dialog.classList.contains("video-expanded")) return;
  const rect = dialog.getBoundingClientRect();
  const isOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;
  if (isOutside) closeProjectDialog();
});

dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  clearVideo();
  dialog.scrollTop = 0;
  lastTrigger?.focus({ preventScroll: true });
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  if (dialog.classList.contains("video-expanded")) { dialog.classList.remove("video-expanded"); syncVideoFullscreen(); return; }
  closeProjectDialog();
});

const techRail = document.querySelector(".tech-rail");
const techBadges = [...document.querySelectorAll(".tech-badge")];
const techTitle = document.querySelector("[data-tech-title]");
const techDescription = document.querySelector("[data-tech-description]");
let selectedTech = null;

const showTechnology = (badge) => {
  if (!badge || !techTitle || !techDescription) return;
  techTitle.textContent = badge.dataset.tech;
  techDescription.textContent = badge.dataset.description;
};

const restoreTechnology = () => {
  if (selectedTech) {
    showTechnology(selectedTech);
    return;
  }
  techTitle.textContent = "Explore the toolkit";
  techDescription.textContent = "Hover, focus or select an icon to see how I have used it.";
};

techBadges.forEach((badge) => {
  badge.addEventListener("pointerenter", () => showTechnology(badge));
  badge.addEventListener("focus", () => showTechnology(badge));
  badge.addEventListener("pointerleave", restoreTechnology);
  badge.addEventListener("click", () => {
    techBadges.forEach((item) => item.classList.remove("is-active"));
    badge.classList.add("is-active");
    selectedTech = badge;
    showTechnology(badge);
  });
});

techRail?.addEventListener("focusout", () => {
  window.setTimeout(() => {
    if (!techRail.contains(document.activeElement)) restoreTechnology();
  }, 0);
});
