let profiles = [
    {
        id: 1,
        name: "Rakhat",
        email: "rakhat@example.com",
        title: "Student",
        bio: "I am a software engineering student"
    }
];
let nextId = 2;

function getAllProfiles() {
    return profiles;
}
function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}
function createProfile(data) {
    const profile = {
        id: nextId,
        name: data.name,
        email: data.email,
        title: data.title,
        bio: data.bio
    };

    nextId++;
    profiles.push(profile);

    return profile;
}
function updateProfile(id, data) {
    const profile = getProfileById(id);

    if (!profile) {
        return null;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.bio = data.bio;

    return profile;
}
function deleteProfile(id) {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return false;
    }

    profiles.splice(index, 1);

    return true;
}
module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
