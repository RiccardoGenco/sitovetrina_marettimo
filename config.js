/* Impostazioni del sito: compila qui i valori e salva. Non serve toccare altro.
   Finché un campo è vuoto, la funzione collegata resta spenta (il modulo avvisa che non è attivo,
   i pulsanti di contatto non compaiono) e nella pagina privacy compare il segnaposto evidenziato. */
window.TE_CONFIG = {
  /* MODULO */
  formEndpoint: 'https://script.google.com/macros/s/AKfycbytDqiV-WN8u5iYCiHFGkLoXEC0teDfk0MOsKjuUuAVM-7syxASmiyw7BUFD7f8ANNTIg/exec', // indirizzo dell'app web Apps Script che riceve il modulo (https://script.google.com/macros/s/.../exec), vedi docs/modulo-apps-script.md

  /* CONTATTI DIRETTI (facoltativi) */
  contactEmail: 'travelegadi@gmail.com', // email per le richieste dirette, per esempio info@dominio.it
  whatsapp: '',          // numero WhatsApp con prefisso e senza spazi né +, per esempio 393331234567

  /* SOCIAL: finché un indirizzo è vuoto il pulsante si vede ma non porta da nessuna parte */
  social: {
    instagram: 'https://www.instagram.com/travelegadi/',
    facebook: 'https://www.facebook.com/profile.php?id=61597725264437',
    tiktok: 'https://www.tiktok.com/@travelegadi5'
  },

  /* ANTI-SPAM (facoltativo) */
  turnstileSiteKey: '0x4AAAAAAF_hi7lxjJwn2Lgn', // chiave del sito di Cloudflare Turnstile (Site Key, è pubblica); la Secret Key va solo nelle proprietà dello script Google

  /* INFORMATIVA PRIVACY (privacy.html) */
  titolare: 'Myland Travels', // nome e cognome o ragione sociale del titolare del trattamento
  sedeTitolare: '',      // indirizzo, partita IVA o codice fiscale del titolare
  emailPrivacy: 'travelegadi@gmail.com',      // email a cui scrivere per esercitare i diritti sui dati
  fornitoreModulo: 'Google (Apps Script e Fogli Google)', // servizio che riceve il modulo, per esempio Formspree
  dataAggiornamento: '11 dicembre 2026'  // data dell'ultimo aggiornamento, per esempio 7 novembre 2026
};
