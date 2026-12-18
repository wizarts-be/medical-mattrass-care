// Texts that client scripts put on the page. Same keys in the three languages.
const nl = {
  gekopieerd: 'Gekopieerd', kopieFout: 'Kopiëren lukte niet',
  gevonden: (n: number) => `${n} ${n === 1 ? 'product' : 'producten'} gevonden`,
  resultaten: (n: number) => `${n} ${n === 1 ? 'resultaat' : 'resultaten'}`,
  gekozen: (n: number) => `${n} gekozen`,
  aantalVan: (x: string) => `Aantal van ${x}`, verwijder: (x: string) => `Verwijder ${x}`, uitvoeringVan: (x: string) => `Uitvoering van ${x}`,
  verwijderd: (x: string) => `${x} verwijderd`, toegevoegd: (x: string) => `${x} toegevoegd`,
  bezig: 'Bezig met versturen…', opnieuw: 'Opnieuw proberen',
  verstuurd: '<strong>Bedankt, uw aanvraag is verstuurd.</strong><p>We antwoorden zo snel mogelijk.</p>',
  mislukt: 'Versturen lukte niet. Probeer opnieuw, of mail ons op',
  klaar: 'Uw e-mail staat klaar.', nietOpen: 'Opende er niets? Mail uw aanvraag naar',
  aanvraag: 'Aanvraag', producten: 'Producten', instelling: 'Instelling', functie: 'Functie', naam: 'Naam', email: 'E-mail', telefoon: 'Telefoon', leveren: 'Leveren in',
  onderwerp: (x: string) => `Aanvraag ${x} via de website`,
};
const fr: typeof nl = {
  gekopieerd: 'Copié', kopieFout: 'La copie a échoué',
  gevonden: (n) => `${n} ${n < 2 ? 'produit trouvé' : 'produits trouvés'}`,
  resultaten: (n) => `${n} ${n < 2 ? 'résultat' : 'résultats'}`,
  gekozen: (n) => `${n} ${n < 2 ? 'choisi' : 'choisis'}`,
  aantalVan: (x) => `Quantité\u00a0: ${x}`, verwijder: (x) => `Supprimer ${x}`, uitvoeringVan: (x) => `Version\u00a0: ${x}`,
  verwijderd: (x) => `Supprimé\u00a0: ${x}`, toegevoegd: (x) => `Ajouté\u00a0: ${x}`,
  bezig: 'Envoi en cours…', opnieuw: 'Réessayer',
  verstuurd: '<strong>Merci, votre demande est envoyée.</strong><p>Nous vous répondons dès que possible.</p>',
  mislukt: 'L’envoi a échoué. Réessayez, ou écrivez-nous à',
  klaar: 'Votre e-mail est prêt.', nietOpen: 'Rien ne s’est ouvert\u00a0? Envoyez votre demande à',
  aanvraag: 'Demande', producten: 'Produits', instelling: 'Établissement', functie: 'Fonction', naam: 'Nom', email: 'E-mail', telefoon: 'Téléphone', leveren: 'Livraison à',
  onderwerp: (x) => `Demande via le site\u00a0: ${x}`,
};
const en: typeof nl = {
  gekopieerd: 'Copied', kopieFout: 'Copying failed',
  gevonden: (n) => `${n} ${n === 1 ? 'product' : 'products'} found`,
  resultaten: (n) => `${n} ${n === 1 ? 'result' : 'results'}`,
  gekozen: (n) => `${n} selected`,
  aantalVan: (x) => `Quantity of ${x}`, verwijder: (x) => `Remove ${x}`, uitvoeringVan: (x) => `Version of ${x}`,
  verwijderd: (x) => `${x} removed`, toegevoegd: (x) => `${x} added`,
  bezig: 'Sending…', opnieuw: 'Try again',
  verstuurd: '<strong>Thank you, your request has been sent.</strong><p>We will reply as soon as possible.</p>',
  mislukt: 'Sending failed. Try again, or email us at',
  klaar: 'Your email is ready.', nietOpen: 'Did nothing open? Email your request to',
  aanvraag: 'Request', producten: 'Products', instelling: 'Organisation', functie: 'Role', naam: 'Name', email: 'Email', telefoon: 'Phone', leveren: 'Deliver to',
  onderwerp: (x) => `Website request: ${x}`,
};
export const t = { nl, fr, en }[document.documentElement.lang as 'nl' | 'fr' | 'en'] ?? nl;
