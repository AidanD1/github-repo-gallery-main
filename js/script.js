const overview = document.querySelector(".overview");
const username = "AidanD1";
const repoList = document.querySelector(".repo-list");
const repoInfoSection = document.querySelector(".repos");
const repoData = document.querySelector(".repo-data");

const getProfileInfo = async function(){
    const profileInfo = await fetch(`https://api.github.com/users/${username}`);
    const data = await profileInfo.json();
    showProfileInfo(data);
    //console.log(profileInfo);    
};

getProfileInfo();

const showProfileInfo = function (data) {
    const div = document.createElement("div");
    div.classList.add("user-info");
    div.innerHTML = `
    <figure>
        <img alt="user avatar" src=${data.avatar_url} />
    </figure>
    <div>
        <p><strong>Name:</strong> ${data.login}<p/>
        <p><strong>Bio:</strong> ${data.bio}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Number of public repos:</strong> ${data.public_repos}</p>
    </div>
    `;
    overview.append(div);
    myRepos();
};

const myRepos = async function () {
    const fetchRepos = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
    const repoData = await fetchRepos.json();
    showRepos(repoData);
};

//myRepos();

const showRepos = function (repos) {
    for (const repo of repos) {
      const repoEntry = document.createElement("li");
      repoEntry.classList.add("repo");
      repoEntry.innerHTML = `<h2>${repo.name}</h2>`;
      repoList.append(repoEntry);
    }
};  

repoList.addEventListener("click", function (e) {
    if (e.target.matches("h2")) {
      const repoName = e.target.innerText;
      console.log(`You clicked on: ${repoName}`);
      getRepoInfo(repoName);
    } 
});

const getRepoInfo = async function (repoName) {
    const fetchInfo = await fetch(`https://api.github.com/repos/${username}/${repoName}`);    
    const repoDetails = await fetchInfo.json();
    console.log(repoDetails);
    const fetchLanguages = await fetch(repoDetails.languages_url);
    const languageData = await fetchLanguages.json();

    const languages = [];
    for (const language in languageData) {
        languages.push(language);
    }

    displayRepoInfo(repoDetails, languages);
};

const displayRepoInfo = function (repoInfo, languages) {
    repoData.innerHTML ="";
    repoData.classList.remove("hide");
    repoInfoSection.classList.add("hide");
    
    
    const div = document.createElement("div");
    div.innerHTML = `
        <h2>Name: ${repoInfo.name}</h2>
        <p>Description: ${repoInfo.description}</p>
        <p>Default Branch: ${repoInfo.default_branch}</p>
        <p>Languages: ${languages.join(", ")}</p>
        <a class="visit" href="${repoInfo.html_url}" target="_blank" rel="noreferrer noopener">View Repo on Github!</a>

    `;
    repoData.append(div);
};