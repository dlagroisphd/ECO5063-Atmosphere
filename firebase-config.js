import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
// Remplacer uniquement les valeurs ci-dessous par celles de la NOUVELLE application Web Firebase ATM.
// Ne jamais réutiliser la configuration du PROSIT Astro.
export const firebaseConfig = {
 apiKey: 'A_CONFIGURER',
 authDomain: 'A_CONFIGURER',
 databaseURL: 'A_CONFIGURER',
 projectId: 'A_CONFIGURER',
 storageBucket: 'A_CONFIGURER',
 messagingSenderId: 'A_CONFIGURER',
 appId: 'A_CONFIGURER'
};
export const configured = Object.values(firebaseConfig).every(v=>v && v!=='A_CONFIGURER');
if(!configured) throw new Error('PROSIT ATM : configurez le nouveau projet Firebase dans firebase-config.js.');
export const app=initializeApp(firebaseConfig);
