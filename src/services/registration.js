export const getRegistrationRoute = (query) => {
 const q=query.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[’‘]/g,"'");
 const wants=/\b(inscri\w*|particip\w*|candidater|rejoindre|reserver|rdv)\b/.test(q)||/\bcomment\b.*\b(faire|venir)\b/.test(q);
 if(!wants)return null;
 if(/\b(ateliers?|permis|cours de francais)\b/.test(q))return "/contact";
 if(/\b(formations?|cycles?)\b/.test(q))return "/formations";
 return null;
};
