const initialJobs = [
    {
        id: 1,
        companyName: "Mobile First Corp",
        position: "React Native Developer",
        location: "Remote",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        description: "Build cross-platform mobile apps with React Native and ship features for millions of users.",
        status: "not_applied"
    },
    {
        id: 2,
        companyName: "CloudScale Labs",
        position: "Frontend Engineer",
        location: "Dhaka",
        type: "Hybrid",
        salary: "$90,000 - $120,000",
        description: "Create accessible dashboard interfaces and collaborate closely with product designers.",
        status: "not_applied"
    },
    {
        id: 3,
        companyName: "DataNest Analytics",
        position: "JavaScript Developer",
        location: "Chattogram",
        type: "On-site",
        salary: "$70,000 - $95,000",
        description: "Develop data-heavy web modules and turn business metrics into clear visual components.",
        status: "not_applied"
    },
    {
        id: 4,
        companyName: "BluePixel Studio",
        position: "UI Engineer",
        location: "Remote",
        type: "Contract",
        salary: "$60,000 - $80,000",
        description: "Implement design systems in production and maintain reusable UI building blocks.",
        status: "not_applied"
    },
    {
        id: 5,
        companyName: "FinBridge",
        position: "Junior Web Developer",
        location: "Dhaka",
        type: "Full-time",
        salary: "$45,000 - $65,000",
        description: "Build and improve customer-facing banking features with reliable frontend code.",
        status: "not_applied"
    },
    {
        id: 6,
        companyName: "HealthSync Tech",
        position: "Frontend Developer",
        location: "Remote",
        type: "Part-time",
        salary: "$40,000 - $55,000",
        description: "Create patient portal experiences that are secure, clear, and mobile friendly.",
        status: "not_applied"
    },
    {
        id: 7,
        companyName: "EcoCommerce",
        position: "Web Application Engineer",
        location: "Sylhet",
        type: "Hybrid",
        salary: "$75,000 - $105,000",
        description: "Develop fast storefront experiences and optimize checkout conversion journeys.",
        status: "not_applied"
    },
    {
        id: 8,
        companyName: "StackOrbit",
        position: "Frontend Intern",
        location: "Remote",
        type: "Internship",
        salary: "$18,000 - $24,000",
        description: "Support senior engineers, fix UI bugs, and learn modern web development workflows.",
        status: "not_applied"
    }
];

let jobs = [...initialJobs];
let activeTab = "all";

const totalCountEl = document.getElementById("total");
const interviewCountEl = document.getElementById("interview");
const rejectedCountEl = document.getElementById("rejected");
const availableCountEl = document.getElementById("available-count");
const cardsSection = document.getElementById("allcards");
const tabButtons = document.querySelectorAll("[data-tab]");

function getFilteredJobs() {
    if (activeTab === "interview") {
        return jobs.filter((job) => job.status === "interview");
    }
    if (activeTab === "rejected") {
        return jobs.filter((job) => job.status === "rejected");
    }
    return jobs;
}

function updateCounts() {
    const interviewCount = jobs.filter((job) => job.status === "interview").length;
    const rejectedCount = jobs.filter((job) => job.status === "rejected").length;
    const filteredJobs = getFilteredJobs();

    totalCountEl.innerText = jobs.length;
    interviewCountEl.innerText = interviewCount;
    rejectedCountEl.innerText = rejectedCount;
    availableCountEl.innerText = `${filteredJobs.length} jobs`;
}

function updateTabStyles() {
    tabButtons.forEach((button) => {
        const tabName = button.dataset.tab;
        if (tabName === activeTab) {
            button.classList.remove("bg-white", "text-slate-500", "border", "border-gray-100");
            button.classList.add("bg-[#4285F4]", "text-white");
            return;
        }

        button.classList.remove("bg-[#4285F4]", "text-white");
        button.classList.add("bg-white", "text-slate-500", "border", "border-gray-100");
    });
}

function getStatusBadge(status) {
    if (status === "interview") {
        return '<span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-600 text-xs font-bold rounded uppercase tracking-wider">Interview</span>';
    }

    if (status === "rejected") {
        return '<span class="inline-block px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded uppercase tracking-wider">Rejected</span>';
    }

    return '<span class="inline-block px-3 py-1 bg-[#E8F0FE] text-[#002B5B] text-xs font-bold rounded uppercase tracking-wider">Not Applied</span>';
}

function getEmptyState() {
    return `
        <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 py-14 px-6 text-center">
            <div class="mb-4 rounded-full bg-white p-4 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 17v-2m6 2v-2m-9 5h12a2 2 0 002-2V7a2 2 0 00-2-2h-3l-1-1h-4L9 5H6a2 2 0 00-2 2v11a2 2 0 002 2z" />
                </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-800">No jobs Available</h3>
            <p class="mt-2 max-w-md text-sm text-slate-500">You have not marked any job in this category yet. Choose a job and update its status to see it here.</p>
        </div>
    `;
}

function getCard(job) {
    const interviewActive = job.status === "interview";
    const rejectedActive = job.status === "rejected";

    return `
        <article class="relative rounded-lg border border-gray-100 bg-white p-6 shadow-sm md:p-8">
            <div class="absolute right-4 top-4 md:right-6 md:top-6">
                <button data-action="delete" data-id="${job.id}" aria-label="Delete job card" title="Delete job card" class="rounded-full border border-gray-200 p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            <div class="space-y-4">
                <div>
                    <h3 class="pr-12 text-xl font-bold text-[#002B5B]">${job.companyName}</h3>
                    <p class="text-base text-slate-500 md:text-lg">${job.position}</p>
                </div>

                <div class="space-y-3">
                    <p class="text-sm text-slate-500">${job.location} • ${job.type} • ${job.salary}</p>
                    ${getStatusBadge(job.status)}
                </div>

                <p class="max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">${job.description}</p>

                <div class="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button data-action="interview" data-id="${job.id}" class="rounded-lg border-2 px-5 py-2 text-sm font-bold uppercase transition ${interviewActive ? "border-emerald-500 bg-emerald-500 text-white" : "border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white"}">
                        Interview
                    </button>
                    <button data-action="rejected" data-id="${job.id}" class="rounded-lg border-2 px-5 py-2 text-sm font-bold uppercase transition ${rejectedActive ? "border-red-500 bg-red-500 text-white" : "border-red-400 text-red-400 hover:bg-red-400 hover:text-white"}">
                        Rejected
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderCards() {
    const filteredJobs = getFilteredJobs();
    if (filteredJobs.length === 0) {
        cardsSection.innerHTML = getEmptyState();
        return;
    }

    cardsSection.innerHTML = filteredJobs.map((job) => getCard(job)).join("");
}

function render() {
    updateCounts();
    updateTabStyles();
    renderCards();
}

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeTab = button.dataset.tab;
        render();
    });
});

cardsSection.addEventListener("click", (event) => {
    const actionButton = event.target.closest("button[data-action]");
    if (!actionButton) {
        return;
    }

    const jobId = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;

    if (action === "delete") {
        jobs = jobs.filter((job) => job.id !== jobId);
        render();
        return;
    }

    const selectedJob = jobs.find((job) => job.id === jobId);
    if (!selectedJob) {
        return;
    }

    if (action === "interview") {
        selectedJob.status = selectedJob.status === "interview" ? "not_applied" : "interview";
    }

    if (action === "rejected") {
        selectedJob.status = selectedJob.status === "rejected" ? "not_applied" : "rejected";
    }

    render();
});

render();