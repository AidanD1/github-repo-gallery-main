const overview = document.querySelector(".overview");
const username = "AidanD1";
const repoList = document.querySelector(".repo-list");

const getProfileInfo = async function(){
    const profileInfo = await fetch(`https://api.github.com/users/${username}`);
    const data = await profileInfo.json();
    showProfileInfo(data);
    console.log(profileInfo);    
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
    gitRepos();
};

const myRepos = async function () {
    const fetchRepos = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
    const repoData = await fetchRepos.json();
    displayRepos(repoData);
};

myRepos();

const displayRepos = function (repos) {
    for (const repo of repos) {
      const repoEntry = document.createElement("li");
      repoEntry.classList.add("repo");
      repoEntry.innerHTML = `<h2>${repo.name}</h2>`;
      repoList.append(repoEntry);
    }
};  