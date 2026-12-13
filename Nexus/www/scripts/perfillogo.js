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

    avatars.forEach(avatar => {
        const link = avatar.querySelector("a");

        if (link) {
            link.textContent = initial;
        } else {
            avatar.textContent = initial;
        }
    });
}

buildProfile();