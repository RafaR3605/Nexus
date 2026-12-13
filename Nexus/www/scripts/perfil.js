import "./perfillogo.js";
const profileForm = document.getElementById("profileForm");

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileBio = document.getElementById("profileBio");

const profileAvatar = document.getElementById("profileAvatar");

const previewName = document.getElementById("previewName");
const previewEmail = document.getElementById("previewEmail");
const previewBio = document.getElementById("previewBio");

let profile = JSON.parse(localStorage.getItem("nexusProfile")) || {
    name: "",
    email: "",
    bio: ""
};


// Carregar os dados guardados
function loadProfile() {

    profileName.value = profile.name;
    profileEmail.value = profile.email;
    profileBio.value = profile.bio;

    updateProfilePreview();
}


// Atualizar a pré-visualização
function updateProfilePreview() {

    previewName.textContent = profile.name || "O teu nome";

    previewEmail.textContent = profile.email || "O teu email";

    previewBio.textContent = profile.bio || "Ainda não adicionaste uma descrição.";

    profileAvatar.textContent = profile.name
        ? profile.name.charAt(0).toUpperCase()
        : "N";

    
}

if (profileForm) {
    profileForm.addEventListener("submit", (event) => {

        event.preventDefault();

        profile.name = profileName.value.trim();
        profile.email = profileEmail.value.trim();
        profile.bio = profileBio.value.trim();

        localStorage.setItem("nexusProfile", JSON.stringify(profile));

        updateProfilePreview();
        buildProfile();

        alert("Perfil atualizado com sucesso!");
    });
}



export function buildProfile() {
    const profile = JSON.parse(localStorage.getItem("nexusProfile")) || {
        name: "",
        email: "",
        bio: ""
    };

    const initial = profile.name
        ? profile.name.charAt(0).toUpperCase()
        : "N";

    const avatars = document.querySelectorAll(".profile");

    avatars.forEach(element => {
        const link = element.querySelector("a");

        if (link) {
            link.textContent = initial;
        } else {
            element.textContent = initial;
        }
    });
}

// Carregar perfil ao abrir a página
loadProfile();
