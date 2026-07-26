// ======================================================
// OPEN WEIGHTS MANIFESTO 2026 - OFFICIAL PDF LOGO WALL SCRIPT
// ======================================================

const signatories = [
    { name: "AI21", cat: "model", label: "前沿 AI 研发", logo: "assets/official_logos/ai21.png" },
    { name: "AMD", cat: "chip", label: "半导体巨头", logo: "assets/official_logos/amd.png" },
    { name: "American Innovators Network", cat: "vc", label: "创新者联盟", logo: "assets/official_logos/american_innovators_network.png" },
    { name: "AMP", cat: "vc", label: "创新基金", logo: "assets/official_logos/amp.png" },
    { name: "Andreessen Horowitz", cat: "vc", label: "顶级风险投资 (a16z)", logo: "assets/official_logos/andreessen_horowitz.png" },
    { name: "Arcee AI", cat: "model", label: "模型微调与SLM", logo: "assets/official_logos/arcee_ai.png" },
    { name: "Arena", cat: "dev", label: "基准测评平台", logo: "assets/official_logos/arena.png" },
    { name: "Baseten", cat: "dev", label: "模型部署服务", logo: "assets/official_logos/baseten.png" },

    { name: "Black Forest Labs", cat: "model", label: "视觉前沿模型", logo: "assets/official_logos/black_forest_labs.png" },
    { name: "Block", cat: "dev", label: "开发者基础设施", logo: "assets/official_logos/block.png" },
    { name: "Box", cat: "dev", label: "云内容基础设施", logo: "assets/official_logos/box.png" },
    { name: "Cisco", cat: "bigtech", label: "科技与网络巨头", logo: "assets/official_logos/cisco.png" },
    { name: "Cloudflare", cat: "bigtech", label: "云安全与网络", logo: "assets/official_logos/cloudflare.png" },
    { name: "Cohere", cat: "model", label: "企业级大模型", logo: "assets/official_logos/cohere.png" },
    { name: "CrowdStrike", cat: "bigtech", label: "端点安全巨头", logo: "assets/official_logos/crowdstrike.png" },
    { name: "Dell Technologies", cat: "bigtech", label: "硬件与计算巨头", logo: "assets/official_logos/dell_technologies.png" },

    { name: "DoorDash", cat: "bigtech", label: "平台经济巨头", logo: "assets/official_logos/doordash.png" },
    { name: "Emergence Capital", cat: "vc", label: "企业软件风投", logo: "assets/official_logos/emergence_capital.png" },
    { name: "Fireworks AI", cat: "model", label: "高性能模型推理", logo: "assets/official_logos/fireworks_ai.png" },
    { name: "Genspark.ai", cat: "dev", label: "AI 应用开发", logo: "assets/official_logos/genspark_ai.png" },
    { name: "GitHub", cat: "dev", label: "全球开源平台", logo: "assets/official_logos/github.png" },
    { name: "Google", cat: "bigtech", label: "科技巨头", logo: "assets/official_logos/google.png" },
    { name: "Hugging Face", cat: "model", label: "开源模型枢纽", logo: "assets/official_logos/hugging_face.png" },
    { name: "IBM", cat: "bigtech", label: "科技巨头", logo: "assets/official_logos/ibm.png" },

    { name: "Inferact", cat: "dev", label: "AI 架构平台", logo: "assets/official_logos/inferact.png" },
    { name: "Interconnects AI", cat: "dev", label: "开源智库", logo: "assets/official_logos/interconnects_ai.png" },
    { name: "The Linux Foundation", cat: "dev", label: "开源基金会", logo: "assets/official_logos/the_linux_foundation.png" },
    { name: "Mariana Minerals", cat: "dev", label: "工业基础设施", logo: "assets/official_logos/mariana_minerals.png" },
    { name: "Meta", cat: "bigtech", label: "科技巨头", logo: "assets/official_logos/meta.png" },
    { name: "Microsoft", cat: "bigtech", label: "科技巨头", logo: "assets/official_logos/microsoft.png" },
    { name: "Mistral", cat: "model", label: "前沿开源大模型", logo: "assets/official_logos/mistral.png" },
    { name: "Morph", cat: "dev", label: "模型转化平台", logo: "assets/official_logos/morph.png" },

    { name: "Mozilla", cat: "dev", label: "开源基金会", logo: "assets/official_logos/mozilla.png" },
    { name: "Nebius", cat: "chip", label: "AI 算力基础设施", logo: "assets/official_logos/nebius.png" },
    { name: "Nous Research", cat: "model", label: "开源 AI 研究所", logo: "assets/official_logos/nous_research.png" },
    { name: "NVIDIA", cat: "chip", label: "GPU 芯片巨头", logo: "assets/official_logos/nvidia.png" },
    { name: "Ollama", cat: "dev", label: "本地模型运行器", logo: "assets/official_logos/ollama.png" },
    { name: "OpenAI", cat: "model", label: "前沿 AI 实验室", logo: "assets/official_logos/openai.png" },
    { name: "OpenClaw", cat: "model", label: "前沿模型", logo: "assets/official_logos/openclaw.png" },
    { name: "Palantir", cat: "dev", label: "国防与企业数据分析", logo: "assets/official_logos/palantir.png" },

    { name: "Palo Alto Networks", cat: "bigtech", label: "网络安全巨头", logo: "assets/official_logos/palo_alto_networks.png" },
    { name: "Periodic Labs", cat: "dev", label: "AI 实验室", logo: "assets/official_logos/periodic_labs.png" },
    { name: "Perplexity", cat: "model", label: "AI 智能搜索", logo: "assets/official_logos/perplexity.png" },
    { name: "Prime Intellect", cat: "model", label: "去中心化训练", logo: "assets/official_logos/prime_intellect.png" },
    { name: "Reflection", cat: "model", label: "推理模型", logo: "assets/official_logos/reflection.png" },
    { name: "Replit", cat: "dev", label: "云端开发环境", logo: "assets/official_logos/replit.png" },
    { name: "ServiceNow", cat: "bigtech", label: "企业级平台", logo: "assets/official_logos/servicenow.png" },
    { name: "Telnyx", cat: "dev", label: "边缘计算网络", logo: "assets/official_logos/telnyx.png" },

    { name: "Trajectory", cat: "dev", label: "预测分析平台", logo: "assets/official_logos/trajectory.png" },
    { name: "Y Combinator", cat: "vc", label: "顶级创业加速器", logo: "assets/official_logos/y_combinator.png" }
];

document.addEventListener("DOMContentLoaded", () => {
    initTicker();
    initSignatoryLogoWall();
    initScrollSpy();
    initCopyActions();
});

// Marquee Ticker Initialization
function initTicker() {
    const tickerContent = document.getElementById("ticker-content");
    if (!tickerContent) return;

    const fullList = [...signatories, ...signatories];
    tickerContent.innerHTML = fullList.map(item => `
        <span class="ticker-item">
            <img src="${item.logo}" alt="${item.name}" class="ticker-logo-img">
            <span>${item.name}</span>
        </span>
    `).join("");
}

// PDF Page 3 Style Logo Wall Grid Implementation
function initSignatoryLogoWall() {
    const grid = document.getElementById("logo-wall-grid");
    const searchInput = document.getElementById("signatory-search");
    const filterPills = document.querySelectorAll(".pill-btn");
    const countSpan = document.getElementById("total-count");

    if (countSpan) countSpan.textContent = signatories.length;

    let activeCat = "all";
    let query = "";

    function render() {
        if (activeCat !== "all" || query !== "") {
            grid.classList.add("filtered");
        } else {
            grid.classList.remove("filtered");
        }

        grid.innerHTML = signatories.map(item => {
            const matchCat = activeCat === "all" || item.cat === activeCat;
            const matchSearch = item.name.toLowerCase().includes(query.toLowerCase()) ||
                                item.label.toLowerCase().includes(query.toLowerCase());
            const isVisible = matchCat && matchSearch;
            const classNames = isVisible ? "logo-wall-item" : "logo-wall-item dimmed";

            return `
                <div class="${classNames}" data-title="${item.name} • ${item.label}">
                    <img src="${item.logo}" alt="${item.name}" class="logo-wall-img">
                </div>
            `;
        }).join("");
    }

    filterPills.forEach(pill => {
        pill.addEventListener("click", () => {
            filterPills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            activeCat = pill.getAttribute("data-cat");
            render();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            query = e.target.value.trim();
            render();
        });
    }

    render();
}

// ScrollSpy Navigation Highlight
function initScrollSpy() {
    const sections = document.querySelectorAll(".article-section");
    const tocLinks = document.querySelectorAll(".toc-link");

    if (sections.length === 0 || tocLinks.length === 0) return;

    window.addEventListener("scroll", () => {
        let currentId = "";
        const scrollPos = window.scrollY + 200;

        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                currentId = sec.getAttribute("id");
            }
        });

        if (currentId) {
            tocLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}

// Copy Text / Share Links & Toast
function initCopyActions() {
    const copyArticleBtn = document.getElementById("btn-copy-article");
    const copyLinkBtn = document.getElementById("btn-copy-link");
    const toast = document.getElementById("toast");

    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2500);
    }

    if (copyArticleBtn) {
        copyArticleBtn.addEventListener("click", () => {
            const article = document.querySelector(".editorial-article");
            if (article) {
                navigator.clipboard.writeText(article.innerText).then(() => {
                    showToast("已成功复制社论全文！");
                }).catch(() => {
                    showToast("复制失败，请手动选择复制。");
                });
            }
        });
    }

    if (copyLinkBtn) {
        copyLinkBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(window.location.href).then(() => {
                showToast("已复制页面链接！");
            }).catch(() => {
                showToast("复制链接失败。");
            });
        });
    }
}
