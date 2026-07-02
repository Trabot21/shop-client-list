/* ==========================================================
   data.js
   Shared data-access layer for the Shop Client List System.
   Both client.html and admin.html load this file so they read
   and write the SAME set of profiles, stored in the browser's
   localStorage under the key below.

   To upgrade this project to use a real server/database instead
   of the browser's local storage, this is the only file you would
   need to rewrite: replace the body of each function with a
   fetch() call to your backend API, keeping the same function
   names and return values so client.html and admin.html don't
   need to change.
   ========================================================== */

const STORAGE_KEY = 'profileDirectory.profiles';
const NEXT_ID_KEY = 'profileDirectory.nextId';

function getProfiles(){
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveProfiles(profiles){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

function getNextId(){
  const raw = localStorage.getItem(NEXT_ID_KEY);
  return raw ? parseInt(raw, 10) : 1;
}

function setNextId(value){
  localStorage.setItem(NEXT_ID_KEY, String(value));
}

function genCode(){
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for(let i=0;i<6;i++) code += chars[Math.floor(Math.random()*chars.length)];
  return code;
}

function initials(name){
  return name.trim().split(/\s+/).map(p=>p[0]).slice(0,2).join('').toUpperCase() || '?';
}

function escapeHtml(str){
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

/* ---- Public API used by client.html and admin.html ---- */

function addProfile({name, role, email, bio}){
  const profiles = getProfiles();
  const id = getNextId();
  const profile = {
    id,
    code: genCode(),
    name, role, email, bio,
    createdAt: new Date().toISOString()
  };
  profiles.push(profile);
  saveProfiles(profiles);
  setNextId(id + 1);
  return profile;
}

function findProfileByCode(code){
  return getProfiles().find(p => p.code === code.trim().toUpperCase());
}

function findProfileById(id){
  return getProfiles().find(p => p.id === id);
}

function updateProfileBio(id, newBio){
  const profiles = getProfiles();
  const profile = profiles.find(p => p.id === id);
  if(!profile) return null;
  profile.bio = newBio.trim();
  saveProfiles(profiles);
  return profile;
}

function deleteProfile(id){
  const profiles = getProfiles().filter(p => p.id !== id);
  saveProfiles(profiles);
}
