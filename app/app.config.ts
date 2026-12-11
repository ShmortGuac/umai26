// Everything an organiser is likely to change lives here.
// Replace the '#' placeholders with real links before going live.
export default defineAppConfig({
  event: {
    name: "U-mai '26",
    tagline: 'University maimai Tournament',
    venue: 'Sunway Wangsa Walk',
    venueAddress: 'Wangsa Walk Mall, Jalan Wangsa Perdana 1, Wangsa Maju, 53300 Kuala Lumpur',
    mapsUrl: 'https://maps.google.com/?q=Wangsa+Walk+Mall+Kuala+Lumpur',
    nearestStation: {
      name: 'LRT Sri Rampai',
      code: 'KJ4',
      line: 'Kelana Jaya Line',
      img: '/img/lrt-sri-rampai.webp',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&origin=LRT+Sri+Rampai&destination=Wangsa+Walk+Mall+Kuala+Lumpur&travelmode=walking',
    },
    finalsDate: '2026-12-12T10:00:00+08:00',
    fee: 'RM20',
    donationGiftThreshold: 'RM15',
  },
  // Update these as donations come in. The total is shown as-is, so keep it in sync with the places.
  prizePool: {
    total: 'RM250',
    places: [
      { place: '1st', amount: 'RM125' },
      { place: '2nd', amount: 'RM75' },
      { place: '3rd', amount: 'RM50' },
    ],
  },
  timeline: [
    { label: 'Registrations', start: '2026-10-10', end: '2026-11-29', display: '10 Oct – 29 Nov', note: 'Still open during prelims' },
    { label: 'Preliminary Rounds', start: '2026-11-15', end: '2026-11-29', display: '15 Nov – 29 Nov', note: 'Online' },
    { label: 'Knockout Rounds', start: '2026-12-12', end: '2026-12-12', display: '12 Dec', note: 'Sunway Wangsa Walk' },
  ],
  // Preliminary round. Keep opensAt/closesAt in sync with the timeline above.
  prelims: {
    opensAt: '2026-11-15T00:00:00+08:00',
    closesAt: '2026-11-29T23:59:59+08:00',
    window: '15 – 29 November 2026',
    deadline: '29 November 2026, 11:59 pm (MYT)',
    songs: [
      { title: 'Outer Science', artist: 'Jin', difficulty: 'MASTER', level: '13', type: 'Standard', img: '/img/Prelim 1.png' },
      { title: 'Sweet Requiem', artist: 'REDALiCE & aran', difficulty: 'MASTER', level: '13+', type: 'DX', img: '/img/Prelim 2.png' },
      { title: 'Paramount☆Showtime!!', artist: 'Hino Isuka', difficulty: 'MASTER', level: '14', type: 'DX', img: '/img/Prelim 3.png' },
    ],
  },
  // Merchandise. Each item can be bought alone (`each`) or as part of its collection's set (`set`).
  merch: {
    howToBuy: 'Walk-in only on finals day, 12 December 2026, at Sunway Wangsa Walk. There are no pre-orders or online sales.',
    collections: [
      {
        name: 'Button Badges',
        each: 'RM5',
        set: 'RM8',
        setNote: 'Both badges',
        items: [
          { name: 'Tofu badge', img: '/img/merch/badge-tofu.png' },
          { name: 'Yuina Badge', img: '/img/merch/badge-yuina.png' },
        ],
        photos: [
          { img: '/img/merch/photo-badges.webp', alt: 'The Yuina and Tofu button badges pinned to a bag' },
        ],
      },
      {
        name: 'Acrylic Keychains',
        each: 'RM8',
        set: 'RM20',
        setNote: 'All three keychains',
        items: [
          { name: 'Yuina keychain', img: '/img/merch/keychain-yuina.png' },
          { name: 'Tofu Ebi keychain', img: '/img/merch/keychain-tofu-ebi.png' },
          { name: 'Yuina & Tofu keychain', img: '/img/merch/keychain-yuina-tofu.png' },
        ],
        photos: [
          { img: '/img/merch/photo-keychain-yuina.webp', alt: 'The Yuina acrylic keychain hanging from a bag' },
          { img: '/img/merch/photo-keychain-tofu-ebi.webp', alt: 'The Tofu Ebi acrylic keychain on a bag' },
          { img: '/img/merch/photo-keychain-yuina-tofu.webp', alt: 'The Yuina holding Tofu acrylic keychain hanging from a bag' },
        ],
      },
      {
        name: 'Sticker Sheet',
        each: 'RM6',
        set: '',
        setNote: '',
        items: [
          { name: 'U-mai Sticker Sheet', img: '/img/merch/sticker-sheet.webp' },
        ],
        photos: [] as { img: string, alt: string }[],
      },
      {
        name: 'Lanyard',
        each: 'RM10',
        set: '',
        setNote: '',
        items: [
          { name: 'U-mai Lanyard', img: '/img/merch/lanyard.png' },
        ],
        photos: [
          { img: '/img/merch/photo-lanyard-1.webp', alt: 'The U-mai lanyard draped over a plush' },
          { img: '/img/merch/photo-lanyard-2.webp', alt: 'The purple end of the U-mai lanyard with its metal clip' },
          { img: '/img/merch/photo-lanyard-3.webp', alt: 'The U-mai lanyard laid flat, showing the chevron and star print' },
        ],
      },
    ],
  },
  links: {
    registration: 'https://forms.gle/Z4g3ZGGrT1d4BSFU9',
    discord: 'https://discord.com/invite/qUEvdDE8XY',
    // Optional online payment link; the button is hidden while empty.
    donation: '',
    donationQr: '/img/donation-qr.png',
    rulebookPdf: '/U-mai26-Rulebook.pdf',
    instagram: '#',
    tiktok: '#',
  },
})
