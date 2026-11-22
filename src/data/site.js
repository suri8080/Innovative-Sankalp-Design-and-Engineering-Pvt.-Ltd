// ─────────────────────────────────────────────────────────────
// SITE SETTINGS — edit company details here and they update
// on every page (header, footer, contact page, about page).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Innovative Sankalp Design & Engineering',
  shortName: 'ISDE',
  legalName: 'Innovative Sankalp Design And Engineering Private Limited',
  tagline: "Mechanical design and engineering drawings, ready for the shop floor.",
  url: 'https://innovativesankalp.com.np',

  email: 'info@innovativesankalp.com.np', // TODO: confirm this mailbox exists
  phoneDisplay: '+977 976-809-3939',
  phoneLink: '+9779768093939',
  whatsappLink: 'https://wa.me/9779768093939',

  address: 'Ward No. 1, Attariya, Godawari Municipality, Kailali, Sudurpashchim Province, Nepal',
  addressShort: 'Attariya, Kailali, Nepal',
  hours: 'Sunday to Friday, 10:00–18:00 Nepal time (UTC+5:45)', // TODO: confirm hours

  regNo: '396352/82/83',
  pan: '623658026',
  incorporated: '15 July 2026 (31 Asar 2083)',

  linkedin: '', // TODO: add LinkedIn URL (leave empty to hide)
  upwork: '',   // TODO: add Upwork profile URL (leave empty to hide)
  bookingLink: '', // TODO: add Calendly / Google booking link (leave empty to hide)

  // Contact form: get a free access key at https://web3forms.com
  // (enter info@innovativesankalp.com.np, they email you the key)
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'How We Work', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const services = [
  {
    id: 'cad-modelling',
    code: '01',
    title: '3D CAD Modelling',
    short: 'Accurate SolidWorks parts and assemblies, built to be edited later.',
    body: 'We build accurate, fully editable SolidWorks parts and assemblies. Models are built with clean feature trees and sensible design intent, so your team can change them later without starting over. We can start from sketches, PDFs, 2D DWG drawings or a verbal brief.',
    receive: 'SolidWorks part and assembly files, STEP/IGES exports, and rendered images on request.',
  },
  {
    id: 'manufacturing-drawings',
    code: '02',
    title: 'Manufacturing & Fabrication Drawings',
    short: 'Dimensioned 2D drawings with GD&T, title blocks and revision control.',
    body: 'We produce 2D drawings that a machinist or fabricator can work from without phoning you. They include the right views, dimensions, tolerances, GD&T where it matters, notes, title blocks and revision tables.',
    receive: 'PDF and DWG/DXF drawings, plus native drawing files.',
  },
  {
    id: 'sheet-metal',
    code: '03',
    title: 'Sheet Metal Design',
    short: 'Flat patterns, bend allowances and laser-ready DXF files.',
    body: 'We design sheet metal parts and enclosures with correct bend radii, K-factors and reliefs for your material and press brake. Flat patterns are checked and ready for laser or plasma cutting.',
    receive: '3D models, flat pattern DXFs and drawings with bend tables.',
  },
  {
    id: 'weldment',
    code: '04',
    title: 'Weldment & Structural Frame Design',
    short: 'Structural frames with cut lists and weld callouts.',
    body: 'We design frames, skids, stands and structures from standard sections. Each comes with cut lists, mitre and cope details and weld symbols on the drawings.',
    receive: 'Weldment models, cut lists with lengths and angles, and fabrication drawings.',
  },
  {
    id: 'reverse-engineering',
    code: '05',
    title: 'Reverse Engineering',
    short: 'From a physical part, photos or a scan to a clean CAD model.',
    body: "You have a part but no drawing. Send the part's measurements, clear photos, a 3D scan or an old worn drawing, and we rebuild it as a clean, editable CAD model and drawing.",
    receive: 'A CAD model, a manufacturing drawing, and notes on any dimensions we had to assume.',
  },
  {
    id: 'product-machine-design',
    code: '06',
    title: 'Product & Machine Design',
    short: 'From concept to a design ready for prototyping.',
    body: 'We take a product or machine from concept to a design ready for prototyping. That covers layout, part design, fastener and component selection, and design-for-manufacture checks. We also support you through prototyping, design validation and design optimisation.',
    receive: 'Concept options, a full assembly model, drawings and a BOM.',
  },
  {
    id: 'bom-documentation',
    code: '07',
    title: 'BOM & Documentation',
    short: 'Bills of materials and fabrication packs your workshop can follow.',
    body: 'We prepare bills of materials, part numbering, assembly instructions and fabrication packs, so the whole job is documented in one clear set.',
    receive: 'BOMs in Excel/PDF and a complete drawing pack.',
  },
  {
    id: 'drawing-conversion',
    code: '08',
    title: 'Drawing Conversion & Clean-up',
    short: 'Paper, scans and old DWGs turned into modern CAD.',
    body: 'We convert paper drawings, scans, PDFs or old 2D DWGs into modern 3D models and standard drawings. We also fix messy existing drawings.',
    receive: 'Updated CAD files and clean drawings.',
  },
];
