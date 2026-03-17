function saveState() {
    const state = {
        view: currentView,
        stack: currentStack,
        index,
        skills,
    };

    localStorage.setItem("echologyx_state", JSON.stringify(state));
}

function loadState() {
    const data = localStorage.getItem("echologyx_state");
    if (!data) return;

    const state = JSON.parse(data);

    currentView = state.view;
    currentStack = state.stack;
    index = state.index;

    if (currentStack && skillsData[currentStack]) {
        skills = skillsData[currentStack];
    }

    if (state.skills?.data) {
        state.skills.data.forEach((saved, i) => {
            if (skills.data?.[i]) skills.data[i].answer = saved.answer;
        });
    }

    const viewMap = {
        home: "home-view",
        skill: currentStack,
        end: "endpage",
    };

    document.querySelector(".app-root").dataset.main =
        viewMap[currentView] ?? "home-view";

    const onRestoreMap = {
        skill: loadSkill,
        end: showEndPage,
    };

    onRestoreMap[currentView]?.();
}

// DATA
const skillsData = {
    frontend: {
        data: [
            {
                logo: "/Images/FD HTML.png",
                title: "HTML5",
                desc: "HTML5 is a markup language used for structuring and presenting content on the World Wide Web.",
                question: "Do you have knowledge about HTML5?",
                answer: null,
            },
            {
                logo: "/Images/FD CSS.png",
                title: "CSS3",
                desc: "CSS is designed to enable the separation of presentation and content, including layout, colors, and fonts",
                question: "Do you have knowledge about CSS3?",
                answer: null,
            },
            {
                logo: "/Images/FD BS.png",
                title: "Bootstrap",
                desc: "Bootstrap utilizes Sass for a modular and customizable architecture. ",
                question: "Do you have knowledge about Bootstrap?",
                answer: null,
            },
            {
                logo: "/Images/FD JS.png",
                title: "Javascript       ",
                desc: "JavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions. ",
                question: "Do you have knowledge about javascript?",
                answer: null,
            },
            {
                logo: "/Images/FD JQ.png",
                title: "jQuery",
                desc: "jQuery is a fast, small, and feature-rich JavaScript library. It makes things like HTML document traversal and manipulation",
                question: "Do you have knowledge about jQuery?",
                answer: null,
            },
            {
                logo: "/Images/FD ES.png",
                title: "ES6",
                desc: "JavaScript ES6 is the newer version of JavaScript that was introduced in 2015. ",
                question: "Do you have knowledge about ES6?",
                answer: null,
            },
            {
                logo: "/Images/FD NPM.png",
                title: "npm Script",
                desc: "An npm script is a convenient way to bundle common shell commands for your project.",
                question: "Do you have knowledge about npm script?",
                answer: null,
            },
            {
                logo: "/Images/FD TS.png",
                title: "TypeScript",
                desc: "TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale. k",
                question: "Do you have knowledge about Typescript?",
                answer: null,
            },
            {
                logo: "/Images/FD React.png",
                title: "React.js",
                desc: "React is a JavaScript library developed by Facebook which, among other things, was used to build Instagram.com.",
                question: "Do you have knowledge about React.js?",
                answer: null,
            },
            {
                logo: "/Images/FD Angular.png",
                title: "Angular.js",
                desc: "AngularJS extends HTML with new attributes. AngularJS is perfect for Single Page Applications (SPAs).",
                question: "Do you have knowledge about Angular.js?",
                answer: null,
            },
            {
                logo: "/Images/FD Vue.png",
                title: "Vue.js",
                desc: "Vue.js is an open-source front end JavaScript framework for building user interfaces and single-page applications.",
                question: "Do you have knowledge about Vue.js?",
                answer: null,
            },
        ],
        progressLabel: "Front-end development",
        endSkillTitle: "front-end development skill",
    },

    backend: {
        data: [
            {
                logo: "/Images/BD PHP.png",
                title: "PHP",
                desc: "PHP is a server scripting language, and a powerful tool for making dynamic and interactive Web pages. ",
                question: "Do you have knowledge about php?",
            },
            {
                logo: "/Images/BD Laravel.png",
                title: "Laravel",
                desc: "Laravel is a PHP web application framework with expressive, elegant syntax. ",
                question: "Do you have knowledge about Laravel?",
                answer: null,
            },
            {
                logo: "/Images/BD API.png",
                title: "REST APIs",
                desc: "JavaScript ES6 is the newer version of JavaScript that was introduced in 2015. ",
                question: "Do you have knowledge about REST APIs",
                answer: null,
            },
            {
                logo: "/Images/BD SQL.png",
                title: "SQL database",
                desc: "SQL is a domain-specific language used in programming and designed for managing data held in a relational database management system",
                question: "Do you have knowledge about sql database?",
                answer: null,
            },
            {
                logo: "/Images/BD C Sharp.png",
                title: "C#",
                desc: "C# is a general-purpose, multi-paradigm programming language.",
                question: "Do you have knowledge about C#?",
                answer: null,
            },
            {
                logo: "/Images/BD ROR.png",
                title: "Ruby on rails",
                desc: "Ruby on Rails is a server-side web application framework.",
                question: "Do you have knowledge about ruby on rails?",
                answer: null,
            },
            {
                logo: "/Images/BD Node.png",
                title: "Node.js",
                desc: "Node.js is an open-source back-end JavaScript runtime environment.",
                question: "Do you have knowledge about Node.js?",
                answer: null,
            },
            {
                logo: "/Images/BD Python.png",
                title: "Python",
                desc: "Python is a high-level interpreted programming language.",
                question: "Do you have knowledge about Python?",
                answer: null,
            },
        ],
        progressLabel: "Back-end development",
        endSkillTitle: "Backend development skill",
    },

    fullstack: {
        data: [
            {
                logo: "/Images/FD HTML.png",
                title: "HTML5",
                desc: "HTML5 is a markup language used for structuring and presenting content on the World Wide Web.",
                question: "Do you have knowledge about HTML5?",
                answer: null,
            },
            {
                logo: "/Images/FD BS.png",
                title: "Bootstrap",
                desc: "Bootstrap utilizes Sass for a modular and customizable architecture.",
                question: "Do you have knowledge about Bootstrap?",
                answer: null,
            },
            {
                logo: "/Images/FD JS.png",
                title: "Javascript",
                desc: "JavaScript is a lightweight programming language.",
                question: "Do you have knowledge about javascript?",
                answer: null,
            },
            {
                logo: "/Images/FD NPM.png",
                title: "npm Script",
                desc: "An npm script is a convenient way to bundle commands.",
                question: "Do you have knowledge about npm script?",
                answer: null,
            },
            {
                logo: "/Images/FD React.png",
                title: "React.js",
                desc: "React is a JavaScript library developed by Facebook.",
                question: "Do you have knowledge about React.js?",
                answer: null,
            },
            {
                logo: "/Images/FD Vue.png",
                title: "Vue.js",
                desc: "Vue.js is an open-source front end JavaScript framework.",
                question: "Do you have knowledge about Vue.js?",
                answer: null,
            },
            {
                logo: "/Images/BD PHP.png",
                title: "PHP",
                desc: "PHP is a server scripting language.",
                question: "Do you have knowledge about php?",
                answer: null,
            },
            {
                logo: "/Images/BD API.png",
                title: "REST APIs",
                desc: "REST APIs allow communication between systems.",
                question: "Do you have knowledge about REST APIs",
                answer: null,
            },
            {
                logo: "/Images/BD C Sharp.png",
                title: "C#",
                desc: "C# is a general-purpose programming language.",
                question: "Do you have knowledge about C#?",
                answer: null,
            },
            {
                logo: "/Images/BD ROR.png",
                title: "Ruby on rails",
                desc: "Ruby on Rails is a server-side framework.",
                question: "Do you have knowledge about ruby on rails?",
                answer: null,
            },
            {
                logo: "/Images/BD Node.png",
                title: "Node.js",
                desc: "Node.js runs JavaScript on the server.",
                question: "Do you have knowledge about Node.js?",
                answer: null,
            },
            {
                logo: "/Images/BD Python.png",
                title: "Python",
                desc: "Python emphasizes readable code.",
                question: "Do you have knowledge about Python?",
                answer: null,
            },
        ],
        progressLabel: "Full-stack development",
        endSkillTitle: "Fullstack development skill",
    },
};

// ELEMENTS
const homeSection = document.getElementById("homeSection");
const skillSection = document.getElementById("skillSection");
const resultSection = document.getElementById("resultSection");
const techLogo = document.getElementById("tech-logo");
const techTitle = document.getElementById("techTitle");
const techDescription = document.getElementById("techDescription");
const techQuestion = document.getElementById("techQuestion");
const progressText = document.getElementById("progressText");
const progressBar = document.querySelector(".progress-indicator");
const answerYes = document.getElementById("answerYes");
const answerNo = document.getElementById("answerNo");
const resultSkillLists = document.getElementById("resultSkillLists");
const resultSkillTitle = document.getElementById("resultSkillTitle");
const returnHome = document.getElementById("return-home");
const stackButtons = document.querySelectorAll(
    "#homeSection .panel-left-content .action-group button"
);

let skills = [];
let currentView = "home";
let currentStack = null;
let index = 0;

stackButtons.forEach((stackBtn) => {
    stackBtn.addEventListener("click", function () {
        const btns = this.dataset.skill;
        const mainContainer = document.querySelector(".app-root");
        mainContainer.dataset.main = btns;

        skills = skillsData[btns];
        currentStack = btns;
        currentView = "skill";
        index = 0;

        saveState();
        loadSkill();
    });
});

const loadSkill = () => {
    const skill = skills.data[index];

    techLogo.src = skill.logo;
    techLogo.alt = skill.title;
    techTitle.textContent = skill.title;
    techDescription.textContent = skill.desc;
    techQuestion.textContent = skill.question;
    progressText.textContent = skills.progressLabel;

    const percent = ((index + 1) / skills.data.length) * 100;
    progressBar.style.width = percent + "%";
};

function showEndPage() {
    resultSkillTitle.textContent = skills.endSkillTitle;
    resultSkillLists.innerHTML = "";

    skills.data.forEach((skill) => {
        const div = document.createElement("div");
        div.classList.add("skill-row");

        const nameOfSkill = document.createElement("span");
        nameOfSkill.textContent = skill.title;

        const icon = document.createElement("img");
        icon.classList.add("result-icon");

        if (skill.answer === "yes") {
            icon.src = "/images/Result Right.png";
        } else {
            icon.src = "/images/Result Cross.png";
        }

        div.append(icon, nameOfSkill);
        resultSkillLists.append(div);
    });
}

function next() {
    if (index < skills.data.length - 1) {
        index++;
        saveState();
        loadSkill();
    } else {
        currentView = "end";

        document.querySelector(".app-root").dataset.main = "endpage";

        saveState();
        showEndPage();
    }
}

returnHome.addEventListener("click", function () {
    localStorage.removeItem("echologyx_state");

    currentView = "home";
    currentStack = null;
    skills = [];
    index = 0;

    document.querySelector(".app-root").dataset.main = "home-view";
});

function handleAnswer(answer) {
    skills.data[index].answer = answer;
    saveState();

    next();
}

answerYes.addEventListener("click", function () {
    handleAnswer("yes");
});

answerNo.addEventListener("click", function () {
    handleAnswer("no");
});

loadState();