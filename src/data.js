// ✦ Tout le contenu du site est ici : modifie ce fichier pour mettre à jour le portfolio ✦

export const profile = {
  name: 'Lau_offi',
  tagline: 'Créatrice de contenu · Streameuse · Organisatrice d’events',
  avatar: '/media/avatar.jpg',
}

export const socials = [
  { name: 'Twitch', handle: 'Lives gaming', url: 'https://www.twitch.tv/', color: '#9146ff' }, // ⚠️ mets ici le lien de ta chaîne Twitch
  { name: 'TikTok', handle: '@lau_off0', url: 'https://www.tiktok.com/@lau_off0', color: '#ff2a55' },
  { name: 'Instagram', handle: '@lau_offi_', url: 'https://www.instagram.com/lau_offi_/', color: '#e1306c' },
  { name: 'YouTube', handle: 'Vidéos longues', url: 'https://www.youtube.com/', color: '#ff2a2a' }, // ⚠️ mets ici le lien de ta chaîne YouTube
]

export const stats = [
  { value: 3665, label: 'likes sur TikTok' },
  { value: 5290, label: 'vues sur mon meilleur clip' },
  { value: 4, label: 'plateformes' },
]

export const formats = [
  { title: 'Contenus verticaux', desc: 'Shorts, Reels, TikTok : les meilleurs moments de live, montés pour frapper en 30 secondes.', icon: '▮' },
  { title: 'Vidéos longues', desc: 'Des formats YouTube pour raconter une aventure, une session ou un défi en entier.', icon: '▬' },
  { title: 'Lives Twitch', desc: 'Gaming en direct, avec la commu. Les lives IRL arrivent très bientôt.', icon: '●' },
]

export const tools = [
  { name: 'CapCut', desc: 'Montage vertical rapide, sous-titres, effets' },
  { name: 'Wondershare Filmora', desc: 'Montage de vidéos longues, transitions, étalonnage' },
]

export const games = ['Dead by Daylight', 'Resident Evil', 'R.E.P.O', 'Fortnite', 'Jeux d’horreur', 'Pokémon TCG', 'Humour', 'IRL bientôt']

// Clips TikTok mis en avant (id = numéro à la fin du lien de la vidéo)
export const clips = [
  { id: '7717168555959061793', title: 'LE FOU RIRE 🤣', tag: 'Humour', views: 5290 },
  { id: '7719391623481773351', title: 'J’ai failli faire une syncope !!', tag: 'Horreur', views: 2720 },
  { id: '7719762909210971431', title: 'Coup de boule de la poupée', tag: 'Horreur', views: 1526 },
  { id: '7701581861797039393', title: 'Bug manette mais 360 quand même 😎', tag: 'Dead by Daylight', views: 1035 },
  { id: '7709003172471262497', title: 'ZÉRO DOUBLON ENCORE ? 🤩', tag: 'Pokémon TCG', views: 823 },
  { id: '7706042604202233121', title: 'Ne pas paniquer… 😂', tag: 'R.E.P.O', views: 779 },
]

// Reels Instagram (code = partie après /reel/ dans le lien)
export const reels = ['DhKTg9FNlKL', 'DhH-zwRovBy', 'DhEzuchIyUE', 'DhCVBFbNKeA']

export const event = {
  title: 'Tournoi amateur Dead by Daylight',
  month: 'Mai 2027',
  date: '2027-05-01T18:00:00+02:00', // ⚠️ ajuste quand la date exacte est fixée
  desc: 'Un tournoi ouvert aux joueurs amateurs : survivants contre tueurs, en live sur Twitch, avec la commu. Les infos et inscriptions arrivent bientôt.',
}
