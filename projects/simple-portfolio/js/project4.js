document.addEventListener('DOMContentLoaded', () => {
    /* PART 1: SETUP VARIABLES
    --------------------------------------------------
    */
    
    // DONE: Get the elements from the DOM and store them in variables. Include the following elements:
    const introduction = document.getElementById("introduction");
    const editIntroButton = document.getElementById("edit-intro");
    const projectList = document.getElementById("project-list");
    const skillList = document.getElementById("skill-list");
    const addSkillButton = document.getElementById("add-skill");
    const newSkillInput = document.getElementById("new-skill");
    const skillLevelInput = document.getElementById("skill-level");
    const contactForm = document.getElementById("contact-form");
    const themeToggleButton = document.getElementById("theme-toggle");
    const body = document.body;

    const savedIntro = localStorage.getItem("introduction");

    if (savedIntro) {
        introduction.textContent = savedIntro;
    }


    /* PART 2: IMPLEMENT DYNAMIC PROJECTS AND SKILLS
    --------------------------------------------------
    */

    const projects = [
        // DONE: Add projects here by defining objects with title, description, and link properties
        // Example: { title: 'Project 1', description: 'Description of project 1', link: '#'}
        {title: 'Project 1', description: 'JavaScript Selectors and DOM Manipulation demo site', link: 'http://cmst388-umgc-cducote.azurewebsites.net/project1'},
        {title: 'Project 2', description: 'Fun Time Cruises registration form with error handling across several input types', link: 'http://cmst388-umgc-cducote.azurewebsites.net/project2'},
        {title: 'Project 3', description: 'UMGC Alumni Association event registration form with dynamic error handling', link: 'http://cmst388-umgc-cducote.azurewebsites.net/project3/event_registration.html'}
    ];

    const skills = [
        // DONE: Add skills here by defining objects with name and level properties
        {name: 'JavaScript', level: '90'},
        {name: 'HTML', level: '75'},
        {name: 'CSS', level: '60'},
        {name: 'Web Design', level: '75'},
        {name: 'C#', level: '85'},
        {name: 'Java', level: '45'}
    ];

    function displayProjects() {
        projectList.innerHTML = '';
        projects.forEach(project => {
            // DONE: Create a new div element assigned to a new variable called projectCard and assign a className of 'project-card'. Set innerHTML to display the project title, description, and link
            // Example: projectCard.innerHTML = `<h3>${project.title}</h3> ...`

            let projectCard = document.createElement("div");
            projectCard.className = "project-card";

            projectCard.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank"> View Project</a>
            `;

            projectList.appendChild(projectCard);
        });
    }

    function displaySkills() {
        skillList.innerHTML = '';
        skills.forEach(skill => {
            // DONE: Create a new li element assigned to a new variable called skillItem. Set innerHTML to display the skill name and level

            let skillItem = document.createElement("li");
            skillItem.innerHTML = `
                <h4>${skill.name}</h4>
                <div class="skill-bar">
                    <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
                </div>
            `;
            
            skillList.appendChild(skillItem);
        });
    }


    /* PART 3: IMPLEMENT INTRO TEXT EDITING
    --------------------------------------------------
    */

    editIntroButton.addEventListener('click', () => {
        // DONE: Prompt the user to enter a new introduction and update the introduction element with the new text
        const newIntro = prompt("Enter a new introduction...", introduction.textContent);

        if (newIntro !== null && newIntro.trim() !== "") {
            introduction.textContent = newIntro;

            localStorage.setItem("introduction", newIntro);
        }
    });


    /* PART 4: IMPLEMENT SKILLS DISPLAY AND CONTACT FORM FUNCTIONALITY
    --------------------------------------------------
    */

    addSkillButton.addEventListener('click', () => {
        const newSkill = newSkillInput.value.trim();
        const skillLevel = parseInt(skillLevelInput.value, 10);
        if (newSkill && skillLevel >= 0 && skillLevel <= 100) {
            // DONE: 
            //   1. Add the new skill to the skills array and display the updated list of skills.
            skills.push({name: newSkill, level: skillLevel}); 
            displaySkills(); 
            
            //   2. Clear the input fields after adding the skill
            newSkillInput.value = "";
            skillLevelInput.value = "";

        } else {
            // DONE: Display an alert if the skill name is empty or the skill level is not between 0 and 100
            alert("Enter a valid skill name and proficiency level between 0 and 100.")
        }
    });

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        // DONE: 
        //   1. Get the values from the form fields name, email, and message and store them in variables.
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();
        let alphaPattern = /^[A-Za-z '-]+$/;
	    let emailPattern = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,252}\.[A-Za-z]{2,}$/;

        //   2. Display an alert if any of the fields are empty. Otherwise, display a success message
        if (name === "" || email === "" || message === "") {
            alert("Please enter your name, email, and a message.");
        }
        
        else if (!alphaPattern.test(name)) {
            alert("Name entered is invalid.");
        }

        else if (!emailPattern.test(email)) {
            alert("Email entered is invalid.");
        }

        else {
            alert("Message submitted.\n\nThank you for reaching out.\nI will respond as soon as possible.")
        }
    });


    /* PART 5: IMPLEMENT THEME TOGGLE
    --------------------------------------------------
    */

    themeToggleButton.addEventListener('click', () => {
        // DONE: Toggle the dark-mode class on the body and save the theme preference to local storage
        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        }

        else {
            localStorage.setItem("theme", "light");
        }
    });


    // Do not edit any code below this line
    function applySavedTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
        }
    }

    applySavedTheme();
    displayProjects();
    displaySkills();
});
