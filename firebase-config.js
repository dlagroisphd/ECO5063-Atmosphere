import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
// Remplacer uniquement les valeurs ci-dessous par celles de la NOUVELLE application Web Firebase ATM.
// Ne jamais réutiliser la configuration du PROSIT Astro.
export const firebaseConfig = {
 apiKey: 'AIzaSyCGD4m28PrcYV4XLEXqmad61ggMGcI4kZE',
 authDomain: 'eco5063-atmosphere.firebaseapp.com',
 databaseURL: 'https://eco5063-atmosphere-default-rtdb.firebaseio.com/',
 projectId: 'eco5063-atmosphere',
 storageBucket: 'eco5063-atmosphere.firebasestorage.app',
 messagingSenderId: '188341559697',
 appId: '1:188341559697:web:9fb33115268db8cb807a30'
};
export const configured = Object.values(firebaseConfig).every(v=>v && v!=='A_CONFIGURER');
if(!configured) throw new Error('PROSIT ATM : configurez le nouveau projet Firebase dans firebase-config.js.');
export const app=initializeApp(firebaseConfig);
