/* your photos and the two pop-up stickers (files in assets/images/) */
const SITE_IMG={"hero": "assets/images/image-011.webp", "about": "assets/images/image-012.jpg", "cupcake": "assets/images/image-013.webp", "cloud": "assets/images/image-014.webp", "hero2": "assets/images/image-015.webp", "mountain": "assets/images/image-016.jpg", "lips": "assets/images/image-017.webp", "owl": "assets/images/image-018.webp", "owl_open": "assets/images/image-019.webp"};
/* movie poster images (embedded). The Hobbies list below refers to them by title. */
const POSTERS={"The Devil Wears Prada": "assets/images/image-020.webp", "The Croods": "assets/images/image-021.webp", "Gravity Falls": "assets/images/image-022.webp", "The Incredibles": "assets/images/image-023.webp", "How to Lose a Guy in 10 Days": "assets/images/image-024.webp", "Dororo": "assets/images/image-025.webp", "Your Name": "assets/images/image-026.webp", "Invincible": "assets/images/image-027.webp", "BEEF": "assets/images/image-028.webp", "Men in Black": "assets/images/image-029.webp", "Attack on Titan": "assets/images/image-030.webp", "How to Train Your Dragon: The Hidden World": "assets/images/image-031.webp", "The Proposal": "assets/images/image-032.webp", "Unthinkable": "assets/images/image-033.webp", "Jurassic World": "assets/images/image-034.webp", "Free Guy": "assets/images/image-035.webp", "Anora": "assets/images/image-036.webp", "Cyberpunk: Edgerunners": "assets/images/image-037.webp", "Supernatural": "assets/images/image-038.webp", "A Whisker Away": "assets/images/image-039.webp", "Alita: Battle Angel": "assets/images/image-040.webp", "Your Lie in April": "assets/images/image-041.webp", "Rush": "assets/images/image-042.webp", "Steins;Gate": "assets/images/image-043.webp", "Fifty Shades of Grey": "assets/images/image-044.webp", "F1": "assets/images/image-045.webp", "The Matrix": "assets/images/image-046.webp", "Moon Knight": "assets/images/image-047.webp", "Me Before You": "assets/images/image-048.webp", "Forrest Gump": "assets/images/image-049.webp", "The Lorax": "assets/images/image-050.webp", "Horimiya": "assets/images/image-051.webp", "The Fast and the Furious": "assets/images/image-052.webp", "WandaVision": "assets/images/image-053.webp", "Avengers: Doomsday": "assets/images/image-054.webp", "A Silent Voice": "assets/images/image-055.webp", "The Boys": "assets/images/image-056.webp", "Harry Potter and the Sorcerer’s Stone": "assets/images/image-057.webp", "Dragon Ball": "assets/images/image-058.webp", "Just Go with It": "assets/images/image-059.webp", "Loki": "assets/images/image-060.webp", "Crazy, Stupid, Love": "assets/images/image-061.webp", "Pirates of the Caribbean: The Curse of the Black Pearl": "assets/images/image-062.webp", "Sex Education": "assets/images/image-063.webp", "Another": "assets/images/image-064.webp", "Top Gun: Maverick": "assets/images/image-065.webp", "The Last of Us": "assets/images/image-066.webp", "Golden Time": "assets/images/image-067.webp", "Dark": "assets/images/image-068.webp", "Friends": "assets/images/image-069.webp", "Dr. Stone": "assets/images/image-070.webp", "Princess Mononoke": "assets/images/image-071.webp", "Frankenstein": "assets/images/image-072.webp", "Howl’s Moving Castle": "assets/images/image-073.webp", "Final Destination": "assets/images/image-074.webp", "Family Guy": "assets/images/image-075.webp", "Darling in the FranXX": "assets/images/image-076.webp", "Ben 10: Alien Force": "assets/images/image-077.webp", "Kaguya-sama: Love Is War": "assets/images/image-078.webp", "Teenage Mutant Ninja Turtles": "assets/images/image-079.webp", "10 Things I Hate About You": "assets/images/image-080.webp", "The Quintessential Quintuplets": "assets/images/image-081.webp", "Sinners": "assets/images/image-082.webp", "It Chapter Two": "assets/images/image-083.webp", "Interstellar": "assets/images/image-084.webp", "Stranger Things": "assets/images/image-085.webp", "The Apothecary Diaries": "assets/images/image-086.webp", "The Avengers": "assets/images/image-087.webp", "Wreck-It Ralph": "assets/images/image-088.webp", "I Want to Eat Your Pancreas": "assets/images/image-089.webp", "Code Geass: Lelouch of the Rebellion": "assets/images/image-090.webp", "Kung Fu Hustle": "assets/images/image-091.webp", "Breaking Bad": "assets/images/image-092.webp", "Blue Box": "assets/images/image-093.webp", "Oshi no Ko": "assets/images/image-094.webp", "Rise of the Guardians": "assets/images/image-095.webp", "Spider-Man: Brand New Day": "assets/images/image-096.webp", "Bullet Train": "assets/images/image-097.webp", "Demon Slayer": "assets/images/image-098.webp", "Gen V": "assets/images/image-099.webp", "Evil Dead Burn": "assets/images/image-100.webp", "Cars": "assets/images/image-101.webp", "I Swear": "assets/images/image-102.webp", "White Chicks": "assets/images/image-103.webp", "The Bear": "assets/images/image-104.webp", "Peacemaker": "assets/images/image-105.webp", "Jumanji": "assets/images/image-106.webp", "Materialists": "assets/images/image-107.webp", "The Hangover": "assets/images/image-108.webp", "Carry-On": "assets/images/image-109.webp", "Kung Fu Panda": "assets/images/image-110.webp", "Ready Player One": "assets/images/image-111.webp", "Fight Club": "assets/images/image-112.webp", "Naruto": "assets/images/image-113.webp", "Tokyo Ghoul": "assets/images/image-114.webp", "The Boy and the Heron": "assets/images/image-115.webp", "Arcane": "assets/images/image-116.webp", "Spider-Man: Across the Spider-Verse": "assets/images/image-117.webp"};


/* ====== EASY EDIT ZONE ====== */
const CONFIG = {
  name: "SAMEER",
  fullName: "Sameer Banstola",                                  // shown on the About slide
  studying: "I am a curious person who loves technology, creativity, and exploring new opportunities.",
  contacts: [   // shown when the chest opens; change handles / links here
    {type:"ig",   label:"Instagram", handle:"@sa.meer_b",         url:"https://www.instagram.com/sa.meer_b"},
    {type:"in",   label:"LinkedIn",  handle:"in/sameer-banstola", url:"https://www.linkedin.com/in/sameer-banstola-1258593b3"},
    {type:"gh",   label:"GitHub",    handle:"github.com/sameerbanstola", url:"https://github.com/sameerbanstola"},
    {type:"mail", label:"Email",     handle:"mesameerbans@gmail.com",    url:"mailto:mesameerbans@gmail.com"}
  ],
  bio: "I enjoy learning new things, discovering new places, and travelling. In my free time, I love watching movies of different genres. I believe every day is a new opportunity to learn, grow, and experience something new.",
  status: "Open to new projects",
  contactIntro: "Have an idea, a question or just want to say hi? Pick a topic, write a few lines and send it, or open the chest to find my links.",
  photos: [   // click the About photo to flip through these (add more lines for more photos)
    {src:SITE_IMG.about, pos:"50% 40%"},
    {src:SITE_IMG.mountain, pos:"50% 62%"}   // second photo (shown after a click)
  ],
  photo: SITE_IMG.about,   // portrait for the About slide (image URL or data: URI)
  details: [   // shown in the About card (Full name comes from fullName above)
    {k:"City & country",  v:"Pokhara, Nepal"},
    {k:"Email",           v:"mesameerbans@gmail.com", href:"mailto:mesameerbans@gmail.com"}
  ],
  heroImage: SITE_IMG.hero,   // cut-out portrait for the Home slide (transparent PNG / WebP)
  heroBack: SITE_IMG.hero2,   // the hidden photo on the back of your Home photo
  heroBackCutout: true,        // true = it is a cut-out (transparent) portrait, false = a normal photo shown in a frame
  heroBackAspect: 0.829,       // width / height of that cut-out
  secretCode: "sameer",       // type this word on the Home slide (or press and hold the photo) to flip it
  heroAspect: 0.56,           // width / height of the part of the portrait that is shown (smaller = more of the body)
};
const SKILL_GROUPS = [   // level: Beginner | Familiar | Practising  (edit text and levels here)
  {name:"Programming & Software Development", icon:"code", items:[
    ["Java","Familiar","Familiar with object-oriented programming, classes, inheritance, ArrayLists, GUI development and basic application development."],
    ["Python","Familiar","Familiar with programming fundamentals, file handling, calculations, data processing and basic application development."],
    ["HTML & CSS","Familiar","Able to create and style web pages, structure content and build responsive layouts."],
    ["JavaScript","Beginner","Basic knowledge of interactive website functionality and programming logic."]]},
  {name:"Operating Systems & Linux", icon:"term", items:[
    ["Ubuntu Linux","Beginner","Learning Linux environments, terminal commands, file management, directory navigation and software installation."],
    ["Linux Command Line","Practising","Practising Bash commands, file operations and basic system administration."],
    ["Windows","Familiar","Familiar with Windows operating systems, software management and troubleshooting."]]},
  {name:"Networking", icon:"net", items:[
    ["Computer Networking","Familiar","Understanding LAN, WAN, network topologies and basic network architecture."],
    ["IP Addressing","Familiar","Familiar with IPv4, subnetting fundamentals and network configuration."],
    ["Network Devices","Familiar","Understanding routers, switches, gateways and their functions."],
    ["DNS & DHCP","Beginner","Basic understanding of domain resolution and automatic IP configuration."],
    ["Network Troubleshooting","Familiar","Familiar with basic connectivity checks and troubleshooting techniques."]]},
  {name:"System Administration & Virtualisation", icon:"server", items:[
    ["Windows Server 2022","Practising","Practical experience with server installation and initial configuration."],
    ["IIS","Familiar","Familiar with installing and configuring Internet Information Services for local website hosting."],
    ["Remote Desktop","Familiar","Understanding remote access and connectivity testing."],
    ["VMware","Practising","Experience creating and managing virtual machines."],
    ["VirtualBox","Familiar","Familiar with virtual machine environments and operating system installation."]]},
  {name:"Database & Data Management", icon:"db", items:[
    ["MySQL","Beginner","Basic understanding of relational databases, tables and SQL concepts."],
    ["File Handling","Practising","Experience reading, writing and managing data through programming."]]},
  {name:"Technical Problem-Solving", icon:"fix", items:[
    ["Debugging","Familiar","Identifying and correcting basic programming errors."],
    ["Troubleshooting","Familiar","Investigating operating system, software and network issues."],
    ["Documentation","Practising","Creating technical documentation, practical reports and step-by-step technical guides."]]}
];
const SKILL_COLUMNS = [[0,4],[2,5],[1,3]];   // which categories share a moving column (columns 1 and 3 move up, column 2 moves down)
const EXPLORING = ["Bash scripting and the Linux terminal","Subnetting and network configuration","Windows Server administration","JavaScript for interactive websites","SQL and relational databases","Virtual machine environments"];
const PROJECT_SETTINGS = { allowAdd: true };   // true = shows the "Add project" button (set to false before you publish the site)
const PROJECTS = [   // add / edit projects here. title: "Name – Subtitle" (the part after the dash becomes the subtitle)
  // image: "photo.jpg" (optional, a file next to this page)   link: live demo URL   repo: source code URL
  {title:"Telemetry Visualizer – High-Frequency Dashboard", desc:"A real-time dashboard concept for streaming high-frequency sensor data, with live charts and a clean, readable layout.", tags:["Dashboard","React","UI Design"], image:"", link:"", repo:""},
  {title:"Geometric Brand Identity – Design System & Motion", desc:"A small design system with a logo, colour palette, typography and motion rules built around simple geometric shapes.", tags:["Branding","Web Design","Motion"], image:"", link:"", repo:""},
  {title:"Streamline Commerce – Fast Checkout Experience", desc:"A fast, low-friction checkout flow for an online store, planned from wireframes through to a working build.", tags:["E-commerce","Laravel","Wireframe"], image:"", link:"", repo:""},
  {title:"Cinematic Web Interfaces – Motion & WebGL", desc:"Experiments with motion and WebGL: smooth scroll-driven animation and 3D scenes that run right in the browser.", tags:["Three.js","GSAP","Web Design"], image:"", link:"", repo:""}
];
const HOBBY = {   // Hobbies slide = movies. Add / remove / reorder movies in the list below.
  eyebrow: "Movies · watched & recommended",
  desc: "One of my favourite hobbies is watching movies and TV series. I enjoy exploring different genres, discovering unique stories, and experiencing different perspectives through cinema. It's my favourite way to relax and spend my free time.",
  clues: [   // the owl shows one of these when you click it (movie quotes / clues): replace with your own
    "Your first movie quote or clue goes here.",
    "Your second movie quote or clue goes here.",
    "Your third movie quote or clue goes here."
  ],
  movies: [   // title, kind ("Movie" or "Series"), genre list, poster image (POSTERS[...] or a URL; "" gives a coloured poster)
    {title:"The Devil Wears Prada", kind:"Movie", genre:["Comedy", "Drama"], poster:POSTERS["The Devil Wears Prada"]},
    {title:"The Croods", kind:"Movie", genre:["Animation", "Adventure", "Comedy"], poster:POSTERS["The Croods"]},
    {title:"Gravity Falls", kind:"Series", genre:["Animation", "Mystery", "Comedy"], poster:POSTERS["Gravity Falls"]},
    {title:"The Incredibles", kind:"Movie", genre:["Animation", "Superhero", "Family"], poster:POSTERS["The Incredibles"]},
    {title:"How to Lose a Guy in 10 Days", kind:"Movie", genre:["Romance", "Comedy"], poster:POSTERS["How to Lose a Guy in 10 Days"]},
    {title:"Dororo", kind:"Series", genre:["Anime", "Action", "Dark Fantasy"], poster:POSTERS["Dororo"]},
    {title:"Your Name", kind:"Movie", genre:["Anime", "Romance", "Fantasy"], poster:POSTERS["Your Name"]},
    {title:"Invincible", kind:"Series", genre:["Animation", "Superhero", "Action"], poster:POSTERS["Invincible"]},
    {title:"BEEF", kind:"Series", genre:["Dark Comedy", "Drama"], poster:POSTERS["BEEF"]},
    {title:"Men in Black", kind:"Movie", genre:["Sci-Fi", "Action", "Comedy"], poster:POSTERS["Men in Black"]},
    {title:"Attack on Titan", kind:"Series", genre:["Anime", "Action", "Dark Fantasy"], poster:POSTERS["Attack on Titan"]},
    {title:"How to Train Your Dragon: The Hidden World", kind:"Movie", genre:["Animation", "Fantasy", "Adventure"], poster:POSTERS["How to Train Your Dragon: The Hidden World"]},
    {title:"The Proposal", kind:"Movie", genre:["Romance", "Comedy"], poster:POSTERS["The Proposal"]},
    {title:"Unthinkable", kind:"Movie", genre:["Thriller", "Action"], poster:POSTERS["Unthinkable"]},
    {title:"Jurassic World", kind:"Movie", genre:["Sci-Fi", "Adventure", "Action"], poster:POSTERS["Jurassic World"]},
    {title:"Free Guy", kind:"Movie", genre:["Action", "Comedy", "Sci-Fi"], poster:POSTERS["Free Guy"]},
    {title:"Anora", kind:"Movie", genre:["Comedy", "Drama", "Romance"], poster:POSTERS["Anora"]},
    {title:"Cyberpunk: Edgerunners", kind:"Series", genre:["Anime", "Sci-Fi", "Action"], poster:POSTERS["Cyberpunk: Edgerunners"]},
    {title:"Supernatural", kind:"Series", genre:["Fantasy", "Horror", "Drama"], poster:POSTERS["Supernatural"]},
    {title:"A Whisker Away", kind:"Movie", genre:["Anime", "Romance", "Fantasy"], poster:POSTERS["A Whisker Away"]},
    {title:"Alita: Battle Angel", kind:"Movie", genre:["Sci-Fi", "Action"], poster:POSTERS["Alita: Battle Angel"]},
    {title:"Your Lie in April", kind:"Series", genre:["Anime", "Romance", "Drama"], poster:POSTERS["Your Lie in April"]},
    {title:"Rush", kind:"Movie", genre:["Sports", "Drama", "Biography"], poster:POSTERS["Rush"]},
    {title:"Steins;Gate", kind:"Series", genre:["Anime", "Sci-Fi", "Thriller"], poster:POSTERS["Steins;Gate"]},
    {title:"Fifty Shades of Grey", kind:"Movie", genre:["Romance", "Drama"], poster:POSTERS["Fifty Shades of Grey"]},
    {title:"F1", kind:"Movie", genre:["Sports", "Action", "Drama"], poster:POSTERS["F1"]},
    {title:"The Matrix", kind:"Movie", genre:["Sci-Fi", "Action"], poster:POSTERS["The Matrix"]},
    {title:"Moon Knight", kind:"Series", genre:["Superhero", "Action", "Mystery"], poster:POSTERS["Moon Knight"]},
    {title:"Me Before You", kind:"Movie", genre:["Romance", "Drama"], poster:POSTERS["Me Before You"]},
    {title:"Forrest Gump", kind:"Movie", genre:["Drama", "Romance"], poster:POSTERS["Forrest Gump"]},
    {title:"The Lorax", kind:"Movie", genre:["Animation", "Comedy", "Family"], poster:POSTERS["The Lorax"]},
    {title:"Horimiya", kind:"Series", genre:["Anime", "Romance", "Slice of Life"], poster:POSTERS["Horimiya"]},
    {title:"The Fast and the Furious", kind:"Movie", genre:["Action", "Crime"], poster:POSTERS["The Fast and the Furious"]},
    {title:"WandaVision", kind:"Series", genre:["Superhero", "Fantasy", "Mystery"], poster:POSTERS["WandaVision"]},
    {title:"Avengers: Doomsday", kind:"Movie", genre:["Superhero", "Action", "Sci-Fi"], poster:POSTERS["Avengers: Doomsday"]},
    {title:"A Silent Voice", kind:"Movie", genre:["Anime", "Drama", "Romance"], poster:POSTERS["A Silent Voice"]},
    {title:"The Boys", kind:"Series", genre:["Superhero", "Dark Comedy", "Action"], poster:POSTERS["The Boys"]},
    {title:"Harry Potter and the Sorcerer’s Stone", kind:"Movie", genre:["Fantasy", "Adventure", "Family"], poster:POSTERS["Harry Potter and the Sorcerer’s Stone"]},
    {title:"Dragon Ball", kind:"Series", genre:["Anime", "Action", "Adventure"], poster:POSTERS["Dragon Ball"]},
    {title:"Just Go with It", kind:"Movie", genre:["Romance", "Comedy"], poster:POSTERS["Just Go with It"]},
    {title:"Loki", kind:"Series", genre:["Superhero", "Fantasy", "Sci-Fi"], poster:POSTERS["Loki"]},
    {title:"Crazy, Stupid, Love", kind:"Movie", genre:["Romance", "Comedy"], poster:POSTERS["Crazy, Stupid, Love"]},
    {title:"Pirates of the Caribbean: The Curse of the Black Pearl", kind:"Movie", genre:["Adventure", "Fantasy", "Action"], poster:POSTERS["Pirates of the Caribbean: The Curse of the Black Pearl"]},
    {title:"Sex Education", kind:"Series", genre:["Comedy", "Drama"], poster:POSTERS["Sex Education"]},
    {title:"Another", kind:"Series", genre:["Anime", "Horror", "Mystery"], poster:POSTERS["Another"]},
    {title:"Top Gun: Maverick", kind:"Movie", genre:["Action", "Drama"], poster:POSTERS["Top Gun: Maverick"]},
    {title:"The Last of Us", kind:"Series", genre:["Drama", "Horror", "Post-apocalyptic"], poster:POSTERS["The Last of Us"]},
    {title:"Golden Time", kind:"Series", genre:["Anime", "Romance", "Comedy"], poster:POSTERS["Golden Time"]},
    {title:"Dark", kind:"Series", genre:["Sci-Fi", "Mystery", "Thriller"], poster:POSTERS["Dark"]},
    {title:"Friends", kind:"Series", genre:["Sitcom", "Comedy", "Romance"], poster:POSTERS["Friends"]},
    {title:"Dr. Stone", kind:"Series", genre:["Anime", "Sci-Fi", "Adventure"], poster:POSTERS["Dr. Stone"]},
    {title:"Princess Mononoke", kind:"Movie", genre:["Anime", "Fantasy", "Adventure"], poster:POSTERS["Princess Mononoke"]},
    {title:"Frankenstein", kind:"Movie", genre:["Gothic Horror", "Sci-Fi", "Drama"], poster:POSTERS["Frankenstein"]},
    {title:"Howl’s Moving Castle", kind:"Movie", genre:["Anime", "Fantasy", "Romance"], poster:POSTERS["Howl’s Moving Castle"]},
    {title:"Final Destination", kind:"Movie", genre:["Horror", "Thriller"], poster:POSTERS["Final Destination"]},
    {title:"Family Guy", kind:"Series", genre:["Animation", "Sitcom", "Comedy"], poster:POSTERS["Family Guy"]},
    {title:"Darling in the FranXX", kind:"Series", genre:["Anime", "Sci-Fi", "Romance"], poster:POSTERS["Darling in the FranXX"]},
    {title:"Ben 10: Alien Force", kind:"Series", genre:["Animation", "Action", "Sci-Fi"], poster:POSTERS["Ben 10: Alien Force"]},
    {title:"Kaguya-sama: Love Is War", kind:"Series", genre:["Anime", "Romance", "Comedy"], poster:POSTERS["Kaguya-sama: Love Is War"]},
    {title:"Teenage Mutant Ninja Turtles", kind:"Series", genre:["Animation", "Action", "Comedy"], poster:POSTERS["Teenage Mutant Ninja Turtles"]},
    {title:"10 Things I Hate About You", kind:"Movie", genre:["Romance", "Comedy"], poster:POSTERS["10 Things I Hate About You"]},
    {title:"The Quintessential Quintuplets", kind:"Series", genre:["Anime", "Romance", "Comedy"], poster:POSTERS["The Quintessential Quintuplets"]},
    {title:"Sinners", kind:"Movie", genre:["Horror", "Thriller"], poster:POSTERS["Sinners"]},
    {title:"It Chapter Two", kind:"Movie", genre:["Horror", "Fantasy"], poster:POSTERS["It Chapter Two"]},
    {title:"Interstellar", kind:"Movie", genre:["Sci-Fi", "Drama", "Adventure"], poster:POSTERS["Interstellar"]},
    {title:"Stranger Things", kind:"Series", genre:["Sci-Fi", "Horror", "Drama"], poster:POSTERS["Stranger Things"]},
    {title:"The Apothecary Diaries", kind:"Series", genre:["Anime", "Mystery", "Drama"], poster:POSTERS["The Apothecary Diaries"]},
    {title:"The Avengers", kind:"Movie", genre:["Superhero", "Action", "Sci-Fi"], poster:POSTERS["The Avengers"]},
    {title:"Wreck-It Ralph", kind:"Movie", genre:["Animation", "Comedy", "Family"], poster:POSTERS["Wreck-It Ralph"]},
    {title:"I Want to Eat Your Pancreas", kind:"Movie", genre:["Anime", "Romance", "Drama"], poster:POSTERS["I Want to Eat Your Pancreas"]},
    {title:"Code Geass: Lelouch of the Rebellion", kind:"Series", genre:["Anime", "Sci-Fi", "Thriller"], poster:POSTERS["Code Geass: Lelouch of the Rebellion"]},
    {title:"Kung Fu Hustle", kind:"Movie", genre:["Action", "Comedy", "Martial Arts"], poster:POSTERS["Kung Fu Hustle"]},
    {title:"Breaking Bad", kind:"Series", genre:["Crime", "Drama", "Thriller"], poster:POSTERS["Breaking Bad"]},
    {title:"Blue Box", kind:"Series", genre:["Anime", "Romance", "Sports"], poster:POSTERS["Blue Box"]},
    {title:"Oshi no Ko", kind:"Series", genre:["Anime", "Drama", "Mystery"], poster:POSTERS["Oshi no Ko"]},
    {title:"Rise of the Guardians", kind:"Movie", genre:["Animation", "Fantasy", "Adventure"], poster:POSTERS["Rise of the Guardians"]},
    {title:"Spider-Man: Brand New Day", kind:"Movie", genre:["Superhero", "Action"], poster:POSTERS["Spider-Man: Brand New Day"]},
    {title:"Bullet Train", kind:"Movie", genre:["Action", "Comedy", "Thriller"], poster:POSTERS["Bullet Train"]},
    {title:"Demon Slayer", kind:"Series", genre:["Anime", "Action", "Dark Fantasy"], poster:POSTERS["Demon Slayer"]},
    {title:"Gen V", kind:"Series", genre:["Superhero", "Dark Comedy", "Drama"], poster:POSTERS["Gen V"]},
    {title:"Evil Dead Burn", kind:"Movie", genre:["Horror"], poster:POSTERS["Evil Dead Burn"]},
    {title:"Cars", kind:"Movie", genre:["Animation", "Comedy", "Family"], poster:POSTERS["Cars"]},
    {title:"I Swear", kind:"Movie", genre:["Drama", "Biography", "Comedy"], poster:POSTERS["I Swear"]},
    {title:"White Chicks", kind:"Movie", genre:["Comedy", "Crime"], poster:POSTERS["White Chicks"]},
    {title:"The Bear", kind:"Series", genre:["Comedy", "Drama"], poster:POSTERS["The Bear"]},
    {title:"Peacemaker", kind:"Series", genre:["Superhero", "Action", "Comedy"], poster:POSTERS["Peacemaker"]},
    {title:"Jumanji", kind:"Movie", genre:["Fantasy", "Adventure", "Family"], poster:POSTERS["Jumanji"]},
    {title:"Materialists", kind:"Movie", genre:["Romance", "Comedy", "Drama"], poster:POSTERS["Materialists"]},
    {title:"The Hangover", kind:"Movie", genre:["Comedy"], poster:POSTERS["The Hangover"]},
    {title:"Carry-On", kind:"Movie", genre:["Action", "Thriller"], poster:POSTERS["Carry-On"]},
    {title:"Kung Fu Panda", kind:"Movie", genre:["Animation", "Action", "Comedy"], poster:POSTERS["Kung Fu Panda"]},
    {title:"Ready Player One", kind:"Movie", genre:["Sci-Fi", "Adventure", "Action"], poster:POSTERS["Ready Player One"]},
    {title:"Fight Club", kind:"Movie", genre:["Drama", "Thriller"], poster:POSTERS["Fight Club"]},
    {title:"Naruto", kind:"Series", genre:["Anime", "Action", "Adventure"], poster:POSTERS["Naruto"]},
    {title:"Tokyo Ghoul", kind:"Series", genre:["Anime", "Dark Fantasy", "Horror"], poster:POSTERS["Tokyo Ghoul"]},
    {title:"The Boy and the Heron", kind:"Movie", genre:["Anime", "Fantasy", "Adventure"], poster:POSTERS["The Boy and the Heron"]},
    {title:"Arcane", kind:"Series", genre:["Animation", "Action", "Fantasy"], poster:POSTERS["Arcane"]},
    {title:"Spider-Man: Across the Spider-Verse", kind:"Movie", genre:["Animation", "Superhero", "Action"], poster:POSTERS["Spider-Man: Across the Spider-Verse"]}
  ]
};
const EDU = [   // newest first: edit the text here  (big = the large outlined text in the corner, url = "Visit website" link)
  {big:"Bachelor", years:"Bachelor level · IT", title:"Bachelor’s Degree in IT", school:"Informatics College Pokhara (ICP)", status:"Ongoing",
   desc:"Currently pursuing my bachelor’s degree in Information Technology (IT) at Informatics College Pokhara (ICP).", tags:["IT","ICP"], url:"https://icp.edu.np/"},
  {big:"11–12", years:"Grades 11 – 12", title:"College (+2) in Management", school:"Prativa (+2)", status:"Completed",
   desc:"Completed my +2 in Management, grades 11 and 12, at Prativa.", tags:["Management","Grades 11–12"], url:"https://prativahss.edu.np/"},
  {big:"1–10", years:"Grades 1 – 10", title:"School", school:"Prativa Secondary School", status:"Completed",
   desc:"This is where I learned my basics: grades 1 to 10 at Prativa Secondary School, where I built my basic knowledge.", tags:["Grades 1–10","Basics"], url:"https://prativahss.edu.np/"}
];
/* ============================ */

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const letters=t=>[...t].map((c,i)=>`<span class="cw"><span class="ch" style="--i:${i}">${c}</span></span>`).join('');
$('#bigname').innerHTML=letters(CONFIG.name);$('#bigEnd').innerHTML=[...CONFIG.name].map((c,i)=>`<span class="ch" style="--i:${i}">${c}</span>`).join('');$('#bigEnd').setAttribute('aria-label',CONFIG.name);$('#fnCap').textContent=CONFIG.fullName.toUpperCase()+' \u00b7 PORTFOLIO';$('#ghostname').innerHTML=letters(CONFIG.name);
addEventListener('mousemove',e=>{const h=$('#hero');h.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));h.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))});
const SL=['hero','about','education','skill','work','gallery','contact','finale'];
const slideHooks=[],onSlide=fn=>slideHooks.push(fn);   // features subscribe: fn(currentIndex, previousIndex)

/* loader */
function splitTag(){let k=0;$$('.tag>span').forEach(sp=>{const ws=sp.textContent.trim().split(/\s+/);sp.innerHTML=ws.map(w=>`<span class="w"><span style="transition-delay:${(3.2+(k++)*.07).toFixed(2)}s">${w}</span></span>`).join(' ')})}
splitTag();
/* intro: every letter of SAMEER shuffles through other letters, runes and symbols before it locks in (TVA-style) */
(function(){
  const sp=[...document.querySelectorAll('#loader .ld-name span')];if(!sp.length)return;
  const word='SAMEER',pool='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟΔΩΞΣ#&§ØЖ◇',lat='SAMERLOKITVBCDFGHJNPQUWXYZ',lock=[650,830,1010,1190,1370,1550],t0=performance.now();
  let last=0;
  const r=a=>a[Math.floor(Math.random()*a.length)];
  function tick(now){
    const e=now-t0;let done=true;
    sp.forEach((el,i)=>{
      if(el.dataset.l==='1')return;
      if(e>=lock[i]){el.dataset.l='1';el.textContent=word[i];el.classList.add('ok','gl');el.style.setProperty('--gx','2px');el.style.setProperty('--gy','0px');setTimeout(()=>el.classList.remove('gl'),110);return}
      done=false;
      if(now-last>62){
        el.textContent=Math.random()<.3?r(lat):r(pool);
        const g=Math.random()<.55;el.classList.toggle('gl',g);
        if(g){el.style.setProperty('--gx',(Math.random()*6-3).toFixed(1)+'px');el.style.setProperty('--gy',(Math.random()*4-2).toFixed(1)+'px')}
      }
    });
    if(now-last>62)last=now;
    if(!done)requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* loader, then the first slide starts */
addEventListener('load',()=>{setTimeout(()=>$('#loader').classList.add('out'),2050);setTimeout(()=>{document.body.classList.add('go');window.startSlides&&startSlides()},2450)});

/* hero figure (original placeholder; swap with CONFIG.heroImage) */
(function(){
  const fig=$('#fig');
  if(CONFIG.heroImage){
    fig.style.setProperty('--ar',CONFIG.heroAspect||.56);
    const cut=CONFIG.heroBackCutout,ratio=(CONFIG.heroBackAspect||.83)/(CONFIG.heroAspect||.56);
    fig.innerHTML='<div class="hf-flip" id="hfFlip"><div class="hf f"><img alt="'+CONFIG.fullName+'" draggable="false" src="'+CONFIG.heroImage+'"></div>'+
      (CONFIG.heroBack?'<div class="hf b'+(cut?' cut':'')+'"'+(cut?' style="width:'+(ratio*100).toFixed(1)+'%;left:'+((1-ratio)*50).toFixed(1)+'%"':'')+'><img alt="" draggable="false" src="'+CONFIG.heroBack+'"></div>':'')+'</div>';
    return}
  fig.innerHTML=`<svg viewBox="0 0 400 560">
   <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5068"/><stop offset="1" stop-color="#171821"/></linearGradient></defs>
   <path d="M10 560 C14 450 70 410 140 392 C170 384 176 370 176 340 L224 340 C224 370 230 384 260 392 C330 410 386 450 390 560Z" fill="url(#sg)"/>
   <rect x="168" y="250" width="64" height="100" rx="24" fill="url(#sg)"/>
   <ellipse cx="200" cy="190" rx="72" ry="92" fill="url(#sg)"/>
  </svg>`;
})();

/* technical skills: three columns that keep moving (two up, one down), plus a slow "currently exploring" strip */
(function(){
  const IC={code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',term:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 10 3 2-3 2M12 15h5"/>',net:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5m0 0-6 5m6-5 6 5"/>',server:'<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',db:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',fix:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4L15 12l-3-3z"/>'};
  const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]}</svg>`,LV={Beginner:1,Familiar:2,Practising:3};
  const group=(g,gi)=>`<div class="skh"><span class="ic">${svg(g.icon)}</span><span class="no">0${gi+1}</span><b>${g.name}</b><small>${g.items.length} skills</small></div>`+
    g.items.map(([n,l,d])=>`<div class="sk"><div class="top"><span class="ic">${svg(g.icon)}</span><span class="lv" data-l="${LV[l]}"><i></i><i></i><i></i>${l}</span></div><b>${n}</b><p>${d}</p></div>`).join('');
  $('#skCols').innerHTML=SKILL_COLUMNS.map((cats,ci)=>{
    const html=cats.map(g=>group(SKILL_GROUPS[g],g)).join(''),n=cats.reduce((a,g)=>a+SKILL_GROUPS[g].items.length+1,0);
    return `<div class="sk-col${ci===1?' down':''}"><div class="sk-track" style="--d:${(n*5.4).toFixed(0)}s;--o:${-ci*9}s">${html}${html}</div></div>`;
  }).join('');
  const ex=EXPLORING.map(t=>`<span>${t}</span>`).join('');$('#skEx').innerHTML=ex+ex;
})();

/* projects: interactive accordion + "Add project" (extra projects are saved in this browser) */
(function(){
  const row=$('#projects'),KEY='sb_extra_projects_v1',GR=[['#0b1330','#2f4fe0'],['#0c2338','#59b7f0'],['#161a3a','#6b5cf0'],['#05050c','#8fb4f5'],['#0a1a2e','#2f8fe0']];
  const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const url=u=>{u=String(u||'').trim();if(!u)return'';if(/^(https?:\/\/|\/|\.\/|#)/i.test(u))return u;return/^[a-z][a-z0-9+.-]*:/i.test(u)?'':'https://'+u};
  let extra=[];try{extra=JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){extra=[]}
  const canAdd=!!PROJECT_SETTINGS.allowAdd,all=()=>[...PROJECTS,...extra.map(p=>({...p,custom:true}))];
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(extra));return true}catch(e){return false}};
  let act=0,ht;
  function render(){
    const list=all();
    row.innerHTML=list.map((p,i)=>{
      const parts=String(p.title||'Untitled').split(/\s+[–—-]\s+/),t=parts[0],sub=parts.slice(1).join(' – '),n=String(i+1).padStart(2,'0'),g=GR[i%GR.length];
      const lk=url(p.link),rp=url(p.repo);
      return `<article class="pj${i===act?' on':''}" data-i="${i}" style="--i:${i}" tabindex="0" role="button" aria-expanded="${i===act}" aria-label="${esc(p.title)}">
        <div class="pj-bg" style="background:linear-gradient(135deg,${g[0]},${g[1]})"></div><div class="pj-art"></div><div class="pj-shade"></div><div class="pj-glow"></div>
        <span class="pj-n">${n}</span><span class="pj-vt">${esc(t)}</span><span class="pj-big">${n}</span>
        <div class="pj-body"><div class="pj-tags">${(p.tags||[]).map(x=>`<span>${esc(x)}</span>`).join('')}</div>
          <h3>${esc(t)}</h3>${sub?`<span class="pj-sub">${esc(sub)}</span>`:''}${p.desc?`<p>${esc(p.desc)}</p>`:''}
          ${(lk||rp)?`<div class="pj-links">${lk?`<a class="pj-btn" href="${esc(lk)}" target="_blank" rel="noopener">Live demo ↗</a>`:''}${rp?`<a class="pj-btn ghost" href="${esc(rp)}" target="_blank" rel="noopener">Source code</a>`:''}</div>`:''}</div>
        ${p.custom&&canAdd?`<button class="pj-del" type="button">Remove</button>`:''}
      </article>`}).join('')+(canAdd?`<article class="pj add" style="--i:${list.length}" tabindex="0" role="button" aria-label="Add project"><b>+</b><span class="pj-vt">Add project</span></article>`:'');
    list.forEach((p,i)=>{if(p.image){const b=row.children[i].querySelector('.pj-bg');b.style.backgroundImage=`url("${p.image}")`;b.style.backgroundColor='#0b0d1e'}});
    $('#pjCount').textContent=String(list.length).padStart(2,'0');
    if(row.classList.contains('in'))requestAnimationFrame(()=>row.classList.add('in'));
  }
  function setAct(i){act=i;[...row.querySelectorAll('.pj:not(.add)')].forEach((p,k)=>{p.classList.toggle('on',k===i);p.setAttribute('aria-expanded',k===i)})}
  row.addEventListener('pointerover',e=>{const p=e.target.closest('.pj:not(.add)');if(!p)return;clearTimeout(ht);ht=setTimeout(()=>setAct(+p.dataset.i),70)});
  row.addEventListener('pointerleave',()=>clearTimeout(ht));
  row.addEventListener('pointermove',e=>{const p=e.target.closest('.pj');if(!p)return;const r=p.getBoundingClientRect();p.style.setProperty('--gx',(e.clientX-r.left)+'px');p.style.setProperty('--gy',(e.clientY-r.top)+'px')});
  row.addEventListener('click',e=>{
    const d=e.target.closest('.pj-del');
    if(d){e.stopPropagation();if(!d.classList.contains('sure')){d.classList.add('sure');d.textContent='Sure? Click again';setTimeout(()=>{d.classList.remove('sure');d.textContent='Remove'},2600);return}
      extra.splice(+d.closest('.pj').dataset.i-PROJECTS.length,1);save();act=Math.max(0,Math.min(act,all().length-1));render();return}
    if(e.target.closest('.pj-btn'))return;
    if(e.target.closest('.pj.add')){openModal();return}
    const p=e.target.closest('.pj');if(p)setAct(+p.dataset.i);
  });
  row.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const p=e.target.closest('.pj');if(!p||e.target.closest('a,button'))return;e.preventDefault();e.stopPropagation();p.classList.contains('add')?openModal():setAct(+p.dataset.i)});
  row.addEventListener('focusin',e=>{const p=e.target.closest('.pj:not(.add)');if(p)setAct(+p.dataset.i)});

  /* add-project dialog */
  const m=document.createElement('div');m.id='pjModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.innerHTML=`<div class="pm-card"><h4>Add a <em>project</em></h4><small>Saved in this browser, so it will still be here next time you open the page. To keep a project on the site for everyone, add it to the PROJECTS list in the code.</small>
    <label>Project image</label><div class="pm-drop" id="pmDrop"><span>Click or drop an image here</span><input type="file" accept="image/*" id="pmFile"></div>
    <label for="pmTitle">Title <i style="text-transform:none;letter-spacing:0;opacity:.7">(use “Name – Subtitle” if you like)</i></label><input type="text" id="pmTitle" maxlength="90" placeholder="My Project – What it does">
    <label for="pmDesc">Short description</label><textarea id="pmDesc" maxlength="260" placeholder="One or two sentences about the project"></textarea>
    <label for="pmTags">Tags (comma separated)</label><input type="text" id="pmTags" placeholder="React, UI Design, Laravel">
    <div class="pm-two"><div><label for="pmLink">Live link</label><input type="text" id="pmLink" placeholder="https://…"></div><div><label for="pmRepo">Source code link</label><input type="text" id="pmRepo" placeholder="https://github.com/…"></div></div>
    <div class="pm-err" id="pmErr"></div><div class="pm-act"><button type="button" id="pmCancel">Cancel</button><button type="button" class="go" id="pmSave">Add project</button></div></div>`;
  document.body.appendChild(m);
  const q=s=>m.querySelector(s);let img='';
  const drop=q('#pmDrop'),file=q('#pmFile'),err=q('#pmErr');
  function toData(f){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const k=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.fillStyle='#0c0d1c';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(f)})}
  async function pick(f){if(!f||!/^image\//.test(f.type))return;try{img=await toData(f);drop.style.backgroundImage=`url("${img}")`;drop.firstElementChild.textContent='Change image';err.textContent=''}catch(e){err.textContent='That image could not be read. Try a JPG or PNG.'}}
  file.addEventListener('change',()=>pick(file.files[0]));
  ['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
  drop.addEventListener('drop',e=>pick(e.dataTransfer.files[0]));
  drop.addEventListener('click',()=>file.click());
  function openModal(){['#pmTitle','#pmDesc','#pmTags','#pmLink','#pmRepo'].forEach(s=>q(s).value='');img='';drop.style.backgroundImage='';drop.firstElementChild.textContent='Click or drop an image here';err.textContent='';m.classList.add('open');setTimeout(()=>q('#pmTitle').focus(),300)}
  const close=()=>m.classList.remove('open');
  q('#pmCancel').addEventListener('click',close);m.addEventListener('mousedown',e=>{if(e.target===m)close()});
  q('#pmSave').addEventListener('click',()=>{
    const title=q('#pmTitle').value.trim();if(!title){err.textContent='Please give the project a title.';q('#pmTitle').focus();return}
    const p={title,desc:q('#pmDesc').value.trim(),tags:q('#pmTags').value.split(',').map(x=>x.trim()).filter(Boolean).slice(0,5),link:q('#pmLink').value.trim(),repo:q('#pmRepo').value.trim(),image:img};
    extra.push(p);if(!save()){extra.pop();err.textContent='This browser has no space left for that image. Try a smaller one.';return}
    act=all().length-1;render();close();
  });
  ['wheel','touchstart','touchend','keydown'].forEach(ev=>m.addEventListener(ev,e=>{if(ev==='keydown'&&e.key==='Escape')close();e.stopPropagation()},{passive:ev!=='wheel'}));
  if(!canAdd)$('#pjAddBtn').style.display='none';else $('#pjAddBtn').addEventListener('click',openModal);
  render();
  onSlide(cur=>{if(SL[cur]==='work'){row.classList.remove('in');act=0;setAct(0);void row.offsetWidth;row.classList.add('in')}else row.classList.remove('in')});
})();

/* hobbies: movie recommendations - infinite sideways carousel (centre poster = selected) + CS:GO case-style random pick */
const movies=(function(){
  const stage=$('#hbStage'),info=$('#hbInfo'),rand=$('#hbRand'),line=$('.hb-line',stage);
  const L=HOBBY.movies,N=L.length;
  $('#hbEye').textContent=HOBBY.eyebrow;$('#hbDesc').textContent=HOBBY.desc;
  /* shimmer text: each line of the description shimmers at its own time, with a long pause between sweeps */
  (function(el){
    const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),txt=String(HOBBY.desc);
    const build=()=>{
      el.innerHTML=txt.split(' ').map(w=>'<span class="w1">'+esc(w)+'</span>').join(' ');
      const rows=[];let top=null;
      $$('.w1',el).forEach(w=>{if(top===null||Math.abs(w.offsetTop-top)>4){rows.push([]);top=w.offsetTop}rows[rows.length-1].push(w.textContent)});
      el.innerHTML=rows.map((r,i)=>'<span class="sl" style="animation-delay:'+(i*2.8)+'s">'+esc(r.join(' '))+'</span>').join('');
    };
    build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,200)});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(build);
  })($('#hbDesc'));
  if(!N){return{step(){},wheel(){},drag(){}}}
  const PAL=['linear-gradient(160deg,#6a5cf5,#9fc2ff)','linear-gradient(160deg,#2b1d1a,#a8453a 55%,#e8b24a)','linear-gradient(160deg,#0c3fd0,#18b7d8)','linear-gradient(160deg,#f08a3c,#a233d6 50%,#18b7d8)','linear-gradient(160deg,#16213e,#4b6a96)','linear-gradient(160deg,#1b1b1f,#6d4aa8)','linear-gradient(160deg,#0f5c4d,#7ad6a6)','linear-gradient(160deg,#7a1f3d,#f2788f)'];
  let pos=0,target=0,prevPos=0,spin=null,shown=-1,lastTick=0,dragging=false,lastDrag=0;
  const wrap=d=>{d=((d%N)+N)%N;return d>N/2?d-N:d};
  const els=L.map((m,i)=>{
    const d=document.createElement('div');d.className='hb-p'+(m.poster?' img':'');
    d.style.background=m.poster?`center/cover no-repeat url("${m.poster}")`:PAL[i%PAL.length];
    d.innerHTML=`<span class="t">${m.title}</span>`;
    d.addEventListener('click',()=>{if(!spin)target=Math.round(pos)+Math.round(wrap(i-Math.round(pos)))});
    stage.appendChild(d);return d;
  });
  function showInfo(i,picked){
    const m=L[i];
    info.innerHTML=(picked?'<span class="pk">Random pick</span>':'')+`<span class="m">${m.kind||''}</span><h3>${m.title}</h3><div class="gn">${(m.genre||[]).map(g=>`<span>${g}</span>`).join('')}</div>`;
  }
  function layout(){
    const pw=els[0].offsetWidth||140,v=Math.abs(pos-prevPos);prevPos=pos;
    const blur=spin?Math.min(5,v*22):0,idx=((Math.round(pos)%N)+N)%N;
    els.forEach((el,i)=>{
      const d=wrap(i-pos),ad=Math.abs(d);
      if(ad>4.4){if(!el._h){el.style.visibility='hidden';el.style.opacity=0;el._h=1}return}
      el._h=0;
      const x=Math.sign(d)*(pw*1.12*Math.min(ad,1)+pw*.8*Math.max(ad-1,0));
      const sc=ad<=1?1-.22*ad:Math.max(.5,.78-.14*(ad-1));
      const op=ad<=1?1-.35*ad:Math.max(0,.65-.25*(ad-1));
      el.style.transform=`translate(-50%,-50%) translateX(${x.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      el.style.opacity=op.toFixed(3);el.style.zIndex=Math.round(100-ad*10);
      el.style.filter=(ad>.45?'saturate(.7) ':'')+(blur>.2?`blur(${blur.toFixed(1)}px)`:'')||'none';
      el.style.visibility=op<=0?'hidden':'';
      el.classList.toggle('sel',i===idx);
    });
    if(!spin&&idx!==shown){shown=idx;showInfo(idx,false)}
  }
  function landed(){
    const idx=((Math.round(pos)%N)+N)%N;shown=idx;showInfo(idx,true);info.classList.remove('dim');
    stage.classList.remove('spinning');rand.disabled=false;
    els[idx].classList.remove('landed');void els[idx].offsetWidth;els[idx].classList.add('landed');
  }
  function frame(now){
    if(spin){
      const t=Math.min(1,(now-spin.t0)/spin.dur),e=1-Math.pow(1-t,5);
      pos=spin.from+(spin.to-spin.from)*e;
      const k=Math.round(pos);if(k!==lastTick){lastTick=k;line.animate([{opacity:1},{opacity:.35},{opacity:1}],{duration:110})}
      if(t>=1){pos=target=spin.to;spin=null;landed()}
    }else{
      if(dragging&&now-lastDrag>110){dragging=false;target=Math.round(target)}   // swipe finished: settle on the nearest movie
      pos+=(target-pos)*(dragging?.24:.15);if(!dragging&&Math.abs(target-pos)<.002)pos=target;
    }
    layout();requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  function step(d){if(spin)return;dragging=false;target=Math.round(target)+d;if(Math.abs(target-pos)>4)target=pos+Math.sign(d)*4}
  function drag(dx){                                       // trackpad: posters move with your fingers (a little faster than 1:1 so it feels light)
    if(spin)return;dragging=true;lastDrag=performance.now();
    target+=dx*1.3/(els[0].offsetWidth||150);
    if(Math.abs(target-pos)>3)target=pos+Math.sign(target-pos)*3;
  }
  function wheel(dy){step(dy>0?1:-1)}                      // real mouse: one wheel notch = one movie, no waiting
  rand.addEventListener('click',()=>{
    if(spin)return;
    const from=Math.round(pos),cur=((from%N)+N)%N;
    let pick=Math.floor(Math.random()*N);if(N>1&&pick===cur)pick=(pick+1+Math.floor(Math.random()*(N-1)))%N;
    const to=from+(3+Math.floor(Math.random()*2))*N+((pick-cur+N)%N);
    target=to;spin={from:pos,to,t0:performance.now(),dur:5200};lastTick=from;
    stage.classList.add('spinning');info.classList.add('dim');rand.disabled=true;
  });
  $('#hbPrev').addEventListener('click',()=>step(-1));$('#hbNext').addEventListener('click',()=>step(1));
  onSlide(cur=>{stage.classList.toggle('in',SL[cur]==='gallery')});
  return{step,wheel,drag};
})();

/* education: hover or click a card on the left, the detail card on the right changes; it also tilts and glows with the mouse */
(function(){
  const tabs=$('#eduTabs'),body=$('#eduBody'),yr=$('#eduYear'),prog=$('#eduProg'),card=$('#eduCard');
  tabs.innerHTML=EDU.map((e,i)=>`<button class="etab"><span class="n">0${i+1}</span><span><b>${e.title}</b><small>${e.school}</small></span><span class="ar">→</span></button>`).join('');
  prog.innerHTML=EDU.map(()=>'<i></i>').join('');
  const tb=$$('.etab',tabs),pb=$$('i',prog);let cur=-1;
  let skT;
  function sel(i){
    if(i===cur)return;cur=i;const e=EDU[i];
    tb.forEach((b,k)=>b.classList.toggle('on',k===i));pb.forEach((p,k)=>p.classList.toggle('on',k<=i));
    yr.textContent=e.big||e.years.split(/\s*—\s*/)[0];yr.style.fontSize=(e.big||'').length>5?'6.5vw':'';yr.style.animation='none';void yr.offsetWidth;yr.style.animation='';
    const html=`<span class="st" style="--k:0"><i class="${e.status==='Ongoing'?'live':''}"></i>${e.status}</span><span class="yrs" style="--k:1">${e.years}</span><h3 style="--k:2">${e.title}</h3><div class="sc" style="--k:3"><em class="grad">${e.school}</em></div><p style="--k:4">${e.desc}</p><div class="tg" style="--k:5">${e.tags.map(t=>'<span>'+t+'</span>').join('')}</div>${e.url?`<a class="lk" style="--k:6" href="${e.url}" target="_blank" rel="noopener">Visit website ↗</a>`:''}`;
    /* skeleton handoff: grey shimmering placeholders first, then they hand off to the real details */
    const sk='<div class="eskel" style="--k:0"><i style="width:118px;height:28px;border-radius:99px"></i><i style="width:90px;height:12px"></i><i style="width:78%;height:36px"></i><i style="width:46%;height:16px"></i><i style="width:92%;height:12px"></i><i style="width:84%;height:12px"></i><i style="width:60%;height:12px"></i><div style="display:flex;gap:8px"><i style="width:60px;height:28px;border-radius:99px"></i><i style="width:76px;height:28px;border-radius:99px"></i><i style="width:54px;height:28px;border-radius:99px"></i></div></div>';
    clearTimeout(skT);body.innerHTML=sk;
    skT=setTimeout(()=>{const w=body.firstElementChild;if(w)w.classList.add('out');skT=setTimeout(()=>{body.innerHTML=html},170)},430);
  }
  tb.forEach((b,i)=>{b.addEventListener('mouseenter',()=>sel(i));b.addEventListener('click',()=>sel(i))});
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(1000px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg)`;
    card.style.setProperty('--gx',((x+.5)*100)+'%');card.style.setProperty('--gy',((y+.5)*100)+'%');
  });
  card.addEventListener('mouseleave',()=>{card.style.transform='';card.style.setProperty('--gx','70%');card.style.setProperty('--gy','20%')});
  onSlide(c=>{if(SL[c]==='education'){cur=-1;sel(0)}});
  sel(0);
})();

/* menu: highlight and colour follow the current slide */
const links=$$('#nav a');
/* Contact me dropdown: one entry per contact link, sized to morph out of the button */
const ctaw=$('#ctaw'),ctaM=$('#ctaMenu');
const CTA_IC={ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',in:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',gh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>'};
ctaM.innerHTML=CONFIG.contacts.map((c,i)=>`<a class="cm" aria-label="${c.label}" title="${c.label}" style="--i:${i}" href="${c.url}"${/^mailto:/.test(c.url)?'':' target="_blank" rel="noopener"'}>${CTA_IC[c.type]||CTA_IC.mail}</a>`).join('');
const sizeCta=()=>{const b=$('.cta');ctaw.style.setProperty('--bw',b.offsetWidth+'px');ctaw.style.setProperty('--bh',b.offsetHeight+'px')};
sizeCta();addEventListener('resize',sizeCta);
/* a click goes to Contact and closes the menu until the mouse leaves; hovering again re-opens it */
ctaw.querySelector('.cta').addEventListener('click',()=>{ctaw.classList.add('shut');document.activeElement&&document.activeElement.blur&&document.activeElement.blur()});
ctaw.addEventListener('mouseleave',()=>ctaw.classList.remove('shut'));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(sizeCta);
/* sliding pill: the highlight glides from one menu link to the next */
const navEl=$('#nav'),pill=document.createElement('span');pill.id='navPill';navEl.prepend(pill);navEl.classList.add('glide');
let pillCur=0,pillFirst=true;
function movePill(c){
  pillCur=c;const a=links[c];
  if(!a){pill.style.opacity='0';return}
  if(pillFirst){pill.style.transition='none'}
  pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';pill.style.opacity='1';
  if(pillFirst){pill.offsetWidth;pill.style.transition='';pillFirst=false}
}
window.addEventListener('resize',()=>{pillFirst=true;movePill(pillCur)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{pillFirst=true;movePill(pillCur)});
onSlide(cur=>{
  links.forEach((a,k)=>a.classList.toggle('on',k===cur));
  movePill(cur);
  const cta=$('.cta');if(cta){cta.classList.toggle('on',SL[cur]==='contact');ctaw.classList.toggle('live',SL[cur]==='contact')}
  document.body.dataset.nav=$('#'+SL[cur]).classList.contains('dark')?'dark':'light';
});

/* About slide: personal details card with a light "decode" text effect */
function aboutBuild(){
  const rows=[{k:"Full name",v:CONFIG.fullName},...CONFIG.details];
  const IC=['<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>','<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'];
  $('#abCard').innerHTML=rows.map((r,i)=>`<div class="tile" style="--i:${i}"><div class="tp"><span class="k">${r.k}</span><span class="ic"><svg viewBox="0 0 24 24">${IC[i]||IC[0]}</svg></span></div><div class="v">${r.href?`<a href="${r.href}">${r.v}</a>`:r.v}</div></div>`).join('');
  $('#bio').textContent=CONFIG.bio;$('#t2').textContent=CONFIG.studying;
  const PH=(CONFIG.photos&&CONFIG.photos.length)?CONFIG.photos:(CONFIG.photo?[{src:CONFIG.photo,pos:'50% 40%'}]:[]);
  const img=p=>`<img alt="${CONFIG.fullName}" draggable="false" src="${p.src}" style="object-position:${p.pos||'50% 40%'}">`;
  const empty=`<div class="ab-ph"><svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="phg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4690"/><stop offset="1" stop-color="#1a2048"/></linearGradient></defs><circle cx="100" cy="92" r="38" fill="url(#phg)"/><path d="M22 260c0-52 34-88 78-88s78 36 78 88z" fill="url(#phg)"/></svg><span>Add your photo</span></div>`;
  $('#abPhoto').innerHTML=`<div class="ab-flip" id="abFlip"><div class="ab-face f">${PH[0]?img(PH[0]):empty}</div><div class="ab-face b">${PH[1]?img(PH[1]):''}</div></div>`;
}
function scramble(el,text,delay){
  if(el.dataset.orig===undefined)el.dataset.orig=text;text=el.dataset.orig;
  const G='ABCDEFGHJKLMNPRSTUVWXYZ0123456789',keepRe=/[\s@.,/\-—]/;let f=0;const N=18;
  clearInterval(el._t);clearTimeout(el._d);el.textContent=text;el.style.opacity=0;
  el._d=setTimeout(()=>{el.style.opacity=1;el._t=setInterval(()=>{
    f++;const keep=Math.floor(text.length*f/N);
    el.textContent=[...text].map((c,i)=>i<keep||keepRe.test(c)?c:G[Math.random()*G.length|0]).join('');
    if(f>=N){clearInterval(el._t);el.textContent=text}},42)},delay);
}
function aboutShow(){
  $('#abCard').classList.add('in');$('#abPhoto').classList.add('in');$('#abWrap').classList.add('in');
  $$('#abCard .v').forEach((v,i)=>{const t=v.querySelector('a')||v;if(t.dataset.orig===undefined)t.dataset.orig=t.textContent;scramble(t,t.dataset.orig,500+i*140)});
}
function aboutHide(){
  $('#abCard').classList.remove('in');$('#abPhoto').classList.remove('in');$('#abWrap').classList.remove('in');$('#bio').classList.remove('show');
  $$('#abCard .v').forEach(v=>{const t=v.querySelector('a')||v;clearInterval(t._t);clearTimeout(t._d);if(t.dataset.orig!==undefined)t.textContent=t.dataset.orig;t.style.opacity=''});
}
aboutBuild();
(function(){   // the photo reacts to the mouse: tilt, light glare, zoom, and a little bounce on click
  const p=$('#abPhoto');
  p.addEventListener('mousemove',e=>{
    const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    p.style.setProperty('--ry',(x*14).toFixed(2)+'deg');p.style.setProperty('--rx',(-y*12).toFixed(2)+'deg');
    p.style.setProperty('--gx',((x+.5)*100)+'%');p.style.setProperty('--gy',((y+.5)*100)+'%');
  });
  p.addEventListener('mouseleave',()=>{p.style.setProperty('--rx','0deg');p.style.setProperty('--ry','0deg')});
})();

/* About slide: typing effect, left to right */
(function(){
  const sec=$('#about'),els=[$('#t1a'),$('#t1b')];
  const lines=[['Hey, I am ',32],[CONFIG.fullName,38]];   // only this is typed; the description below just fades in
  let tok=0,on=false;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  async function run(my){
    for(let k=0;k<2;k++){
      $$('.cur').forEach(c=>c.classList.remove('cur'));els[k].classList.add('cur');
      const [txt,sp]=lines[k];
      for(let i=1;i<=txt.length;i++){if(my!==tok)return;els[k].textContent=txt.slice(0,i);await wait(sp+Math.random()*14)}
      if(k===1)await wait(180);
    }
    if(my===tok){$('#t2').classList.add('show');setTimeout(()=>{if(my===tok)$('#bio').classList.add('show')},260)}
  }
  function reset(){tok++;on=false;els.forEach(e=>{e.textContent='';e.classList.remove('cur')});$('#t2').classList.remove('show');aboutHide()}
  onSlide(cur=>{
    if(SL[cur]==='about'){reset();on=true;run(tok);aboutShow()}
    else if(on)reset()});
})();

/* links: open in a new tab; if this page is shown somewhere that blocks new tabs, copy the link and say so */
(function(){
  const toast=$('#toast');let tt=0;
  const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),4500)};
  const copy=txt=>{try{navigator.clipboard.writeText(txt).catch(()=>{})}catch(_){}try{const t=document.createElement('textarea');t.value=txt;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}catch(_){}};
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    const h=a.getAttribute('href');if(!h||h[0]==='#')return;
    e.preventDefault();
    if(h.startsWith('mailto:')){
      const addr=h.slice(7).split('?')[0];copy(addr);
      try{window.location.href=h}catch(_){}
      say('Opening your email app · address copied: '+addr);
      return;
    }
    let w=null;try{w=window.open(h,'_blank')}catch(_){}
    if(w){try{w.opener=null}catch(_){}}
    else{copy(h);say('Link copied, paste it into a new tab: '+h)}
  });
})();

/* contact: topic chips + message -> email link, copy button, mouse spotlight and magnetic buttons */
(function(){
  const email=(CONFIG.contacts.find(c=>c.type==='mail')||{}).handle||'';
  $('#ctStatus').textContent=CONFIG.status;$('#ctSub').textContent=CONFIG.contactIntro;
  const TOPICS=["A project","Collaboration","Internship or job","Just saying hi"];
  const chips=$('#cmpChips'),send=$('#cmpSend'),nm=$('#cmpName'),msg=$('#cmpMsg');let topic=TOPICS[0];
  chips.innerHTML=TOPICS.map((t,i)=>`<button type="button" class="cchip${i?'':' on'}">${t}</button>`).join('');
  function upd(){
    const body=`Hi,\n\n${msg.value||'I would like to talk about '+topic.toLowerCase()+'.'}\n\n${nm.value?'— '+nm.value:''}`;
    send.href=`mailto:${email}?subject=${encodeURIComponent('Portfolio message: '+topic)}&body=${encodeURIComponent(body)}`;
  }
  chips.addEventListener('click',e=>{const b=e.target.closest('.cchip');if(!b)return;$$('.cchip',chips).forEach(x=>x.classList.toggle('on',x===b));topic=b.textContent;upd()});
  nm.addEventListener('input',upd);msg.addEventListener('input',upd);upd();
  $('#cmpCopy').addEventListener('click',async e=>{
    const b=e.currentTarget,o='Copy email';
    try{await navigator.clipboard.writeText(email)}catch(_){const t=document.createElement('textarea');t.value=email;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(__){}t.remove()}
    b.textContent='Copied ✓';setTimeout(()=>b.textContent=o,1600);
  });
  const sec=$('#contact');
  sec.addEventListener('mousemove',e=>{
    sec.style.setProperty('--sx',e.clientX+'px');sec.style.setProperty('--sy',e.clientY+'px');
    $$('.mag',sec).forEach(m=>{const r=m.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);m.style.translate=Math.hypot(dx,dy)<110?`${(dx*.22).toFixed(1)}px ${(dy*.3).toFixed(1)}px`:'0 0'});
  });
  sec.addEventListener('mouseleave',()=>$$('.mag',sec).forEach(m=>m.style.translate='0 0'));
})();

/* contact: flip the message card over to my business card */
(function(){
  const box=$('.cmp-flip'),bc=$('#bcard');if(!box||!bc)return;
  const ini=CONFIG.fullName.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const rows=CONFIG.contacts.map(c=>`<li><a href="${c.url}"${/^mailto:/.test(c.url)?'':' target="_blank" rel="noopener"'}>${CTA_IC[c.type]||CTA_IC.mail}<span>${c.handle}</span></a></li>`).join('');
  bc.innerHTML=`<div class="bc-top"><div class="bc-logo" id="bcLogo">${ini}</div><div class="bc-id"><b>${CONFIG.fullName}</b><span>Fullstack developer</span></div><button type="button" class="flipbtn" data-flip>Flip back ↻</button></div><ul class="bc-list">${rows}</ul><div class="bc-foot"><span>${CONFIG.status}</span><span>${new Date().getFullYear()}</span></div>`;
  box.addEventListener('click',e=>{if(e.target.closest('[data-flip]'))box.classList.toggle('flipped')});
  onSlide(c=>{if(SL[c]!=='contact')box.classList.remove('flipped')});
})();

/* contact: the arrow in the bottom-right corner is a "next page" button: it moves to the next slide */
(function(){
  const b=$('#tbcBtn');if(!b)return;
  b.addEventListener('click',()=>{dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));b.blur()});
})();

/* hidden signature (Easter egg): triple-click the © in the Contact footer to reveal the owl mark */
(function(){
  const mk=$('#crMark'),seal=$('#seal');if(!mk||!seal)return;
  let n=0,t;const close=()=>seal.classList.remove('on');
  mk.addEventListener('click',()=>{n++;clearTimeout(t);t=setTimeout(()=>n=0,1400);if(n>=3){n=0;seal.classList.add('on')}});
  seal.addEventListener('click',close);
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  onSlide(c=>{if(SL[c]!=='contact')close()});
})();

/* contact: treasure chest (double-click / double-tap to open) */
(function(){
  const chest=$('#chest'),stage=$('#stage'),layer=$('#loot'),hint=$('#hint');
  const ICON={
    ig:['#f58529','#dd2a7b','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'],
    in:['#0a66c2','#4d9be8','<path d="M6 9v9M6 5.5v.01M10 18V9m0 3c0-2 1.5-3 3-3s3 1 3 3v6"/>'],
    gh:['#2b3137','#5a6570','<path d="M9 19c-4 1.2-4-2-6-2.5m12 4.5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.6 3.7 5.6 4 5.6 4a4.2 4.2 0 0 0-.1 3.1A4.5 4.5 0 0 0 4.3 10.2c0 4.5 2.7 5.5 5.3 5.8a2.8 2.8 0 0 0-.8 2.2V21"/>'],
    mail:['#2f4fe0','#59b7f0','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>']
  };
  layer.innerHTML=CONFIG.contacts.map(c=>{const [c1,c2,p]=ICON[c.type]||ICON.mail;
    return `<a class="loot" href="${c.url}" target="_blank" rel="noopener" style="--c1:${c1};--c2:${c2}"><i><svg viewBox="0 0 24 24">${p}</svg></i><span><b>${c.label}</b><small>${c.handle}</small></span></a>`}).join('');
  const items=$$('.loot',layer),spots=[[-235,-95,-8],[-205,-235,5],[225,-215,-6],[245,-85,7],[0,-380,0]];
  const word=matchMedia('(hover:none)').matches?'Double-tap':'Double-click';
  let open=false,last=0;
  const say=()=>hint.textContent=open?word+' the chest again to close it':word+' the chest to open it';say();
  function burst(){
    for(let i=0;i<32;i++){
      const s=document.createElement('i'),a=(-170+Math.random()*160)*Math.PI/180,d=90+Math.random()*200,z=5+Math.random()*7;
      s.className='sp';s.style.cssText=`width:${z}px;height:${z}px;background:${['#ffd166','#fff3b0','#ffb703','#8fb4f5'][i%4]}`;
      layer.appendChild(s);
      s.animate([{transform:'translate(-50%,-50%) rotate(45deg) scale(1)',opacity:1},
        {transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+70}px)) rotate(${300+Math.random()*400}deg) scale(0)`,opacity:0}],
        {duration:900+Math.random()*700,delay:Math.random()*160,easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish=()=>s.remove();
    }
  }
  function setOpen(v){
    open=v;chest.classList.toggle('open',v);
    const k=Math.min(1,stage.clientWidth/660);
    items.forEach((el,i)=>{const [x,y,r]=spots[i%spots.length];
      el.style.setProperty('--d',(v?.15+i*.09:0)+'s');
      el.style.setProperty('--tx',v?x*k+'px':'0px');el.style.setProperty('--ty',v?y*k+'px':'0px');
      el.style.setProperty('--r',v?r+'deg':'0deg');el.style.setProperty('--s',v?1:0);
      el.classList.toggle('on',v)});
    say();if(v)burst();
  }
  chest.addEventListener('pointerup',()=>{
    const now=performance.now();
    if(now-last<420){last=0;setOpen(!open)}
    else{last=now;chest.classList.remove('shake');void chest.offsetWidth;chest.classList.add('shake')}
  });
  chest.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setOpen(!open)}});
})();

/* ===== slide engine: exactly one slide is visible; wheel / swipe / keys / dots / menu show the next one instantly ===== */
(function(){
  const S=SL.map(id=>document.getElementById(id)),N=S.length,HOB=SL.indexOf('gallery');
  const dots=$('#dots'),pn=$('#pn'),cnt=$('#pager .count');
  let cur=0,lock=0,started=false,lastW=0,padUntil=0;
  const isMouseWheel=e=>{                                    // discrete mouse-wheel notches vs smooth trackpad scrolling
    if(e.deltaX!==0)return false;if(e.deltaMode===1)return true;
    if(Math.abs(e.deltaY)<50)return false;                   // trackpads send many small steps; a wheel notch is big
    const w=e.wheelDeltaY;return typeof w==='number'&&w!==0?Math.abs(w)%120===0:Number.isInteger(e.deltaY);
  };
  S[0].classList.add('on');
  dots.innerHTML=S.map((e,i)=>`<button aria-label="Slide ${i+1}" data-i="${i}"></button>`).join('');
  const btn=$$('button',dots);btn.forEach(b=>b.onclick=()=>set(+b.dataset.i));
  const TYPES=[null,'up','right','fade','circle','up','right','circle'];   // entrance effect of each slide: up (push), right (wipe), fade (zoom-fade), circle (reveal)
  const EASE='cubic-bezier(.7,0,.2,1)',REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let anims=[],tok=0;
  function effect(type,el,old,fwd){
    const o={duration:REDUCED?0:950,easing:EASE,fill:'both'},a=[];
    if(type!=='hero')[...old.children].forEach(c=>a.push(c.animate([{opacity:1,visibility:'visible'},{opacity:0,visibility:'hidden'}],{duration:REDUCED?0:170,easing:'linear',fill:'both'})));
    if(type==='hero'){            // Home <-> About: the Home photo zooms in and sinks (the intro in reverse) while About opens up from the bottom; its photo zooms out
      const about=S[1],fig=$('#fig'),chs=$$('#bigname .ch,#ghostname .ch'),per=chs.length/2||1,side=$$('.tag,.kanji',S[0]),wrap=$('#abWrap');
      const D=REDUCED?0:1,b={easing:EASE,fill:'both'};
      if(fwd){
        a.push(about.animate([{clipPath:'circle(0% at 50% 100%)'},{clipPath:'circle(150% at 50% 100%)'}],{...b,duration:1000*D,delay:260*D}));
        a.push(fig.animate([{transform:'translateY(0) scale(1)',opacity:1},{transform:'translateY(16vh) scale(1.14)',opacity:0}],{fill:'both',duration:850*D,easing:'cubic-bezier(.5,0,.75,0)'}));
        chs.forEach((c,i)=>a.push(c.animate([{transform:'none'},{transform:'translateY(112%) rotate(8deg)'}],{...b,duration:600*D,delay:(i%per)*50*D})));
        side.forEach(e=>a.push(e.animate([{opacity:1},{opacity:0}],{...b,duration:450*D})));
        a.push(wrap.animate([{transform:'scale(1.5)',opacity:0},{transform:'none',opacity:1}],{...b,duration:1300*D,delay:430*D}));
      }else{
        a.push(about.animate([{clipPath:'circle(150% at 50% 100%)'},{clipPath:'circle(0% at 50% 100%)'}],{...b,duration:950*D}));
        a.push(wrap.animate([{transform:'none',opacity:1},{transform:'scale(1.35)',opacity:0}],{...b,duration:650*D}));
        a.push(fig.animate([{transform:'translateY(16vh) scale(1.14)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1}],{fill:'both',duration:1100*D,delay:350*D,easing:'cubic-bezier(.16,.9,.24,1)'}));
        chs.forEach((c,i)=>a.push(c.animate([{transform:'translateY(112%) rotate(8deg)'},{transform:'none'}],{fill:'both',duration:1000*D,delay:(380+(i%per)*90+(i>=per?250:0))*D,easing:'cubic-bezier(.16,.9,.24,1)'})));
        side.forEach(e=>a.push(e.animate([{opacity:0},{opacity:1}],{...b,duration:600*D,delay:750*D})));
      }
      return a;
    }
    if(type==='up'){
      a.push(el.animate([{transform:`translateY(${fwd?100:-100}%)`},{transform:'none'}],o));
      a.push(old.animate([{transform:'none',filter:'brightness(1)'},{transform:`translateY(${fwd?-16:16}%)`,filter:'brightness(.55)'}],o));
    }else if(type==='right'){
      a.push(el.animate([{clipPath:fwd?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],o));
      a.push(old.animate([{transform:'none',filter:'brightness(1)'},{transform:`translateX(${fwd?-7:7}%)`,filter:'brightness(.6)'}],o));
    }else if(type==='fade'){
      a.push(el.animate([{opacity:0,transform:'scale(1.07)'},{opacity:1,transform:'none'}],o));
      a.push(old.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.95)'}],o));
    }else{
      a.push(el.animate([{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(150% at 50% 50%)'}],o));
      a.push(old.animate([{transform:'none',filter:'brightness(1)'},{transform:'scale(.95)',filter:'brightness(.55)'}],o));
    }
    return a;
  }
  function settle(){S.forEach((s,i)=>{s.classList.toggle('on',i===cur);s.style.zIndex='';s.style.pointerEvents=''})}
  function set(n,force){
    n=Math.max(0,Math.min(N-1,n));if(n===cur&&!force)return;
    anims.forEach(a=>a.cancel());anims=[];                       // interrupted: finish the previous move at once
    const prev=cur;cur=n;lock=performance.now()+950;const my=++tok;
    if(force||prev===cur||!started){settle()}
    else{
      const fwd=cur>prev,el=S[cur],old=S[prev],type=(Math.max(cur,prev)===1&&Math.min(cur,prev)===0)?'hero':(TYPES[Math.max(cur,prev)]||'fade');
      S.forEach((s,i)=>{s.classList.toggle('on',i===cur||i===prev);s.style.zIndex=type==='hero'?(i===1?20:i===0?10:''):(i===cur?20:i===prev?10:'');});
      old.style.pointerEvents='none';
      anims=effect(type,el,old,fwd);
      Promise.all(anims.map(a=>a.finished)).then(()=>{if(my!==tok)return;anims.forEach(a=>a.cancel());anims=[];settle()}).catch(()=>{});
    }
    pn.textContent=String(cur+1).padStart(2,'0');cnt.style.setProperty('--p',(cur+1)/N);
    btn.forEach((b,i)=>{b.classList.toggle('on',i===cur);b.classList.toggle('done',i<cur)});
    setTimeout(()=>{if(my===tok)slideHooks.forEach(h=>h(cur,prev))},force?0:280);   // slide content starts once the move is under way
  }
  set(0,true);
  window.startSlides=()=>{started=true};
  addEventListener('wheel',e=>{
    e.preventDefault();if(!started||e.ctrlKey)return;
    const adx=Math.abs(e.deltaX),ady=Math.abs(e.deltaY);if(adx<2&&ady<2)return;
    if(adx<=ady&&ady<8)return;                               // tiny vertical movement: ignore
    const now=performance.now(),gap=now-lastW,dir=e.deltaY>0?1:-1;lastW=now;
    const mouse=isMouseWheel(e);if(!mouse)padUntil=now+700;
    const pad=!mouse||now<padUntil;                         // trackpad (or still inside a trackpad gesture)
    if(cur===HOB){
      if(adx>ady){movies.drag(e.deltaX);return}              // sideways swipe on the trackpad: the posters follow your fingers
      if(!pad){movies.wheel(e.deltaY);return}                // real mouse wheel: scrolling browses the posters
    }else if(adx>ady)return;
    if(gap<130||now<lock)return;                           // one scroll gesture = one slide
    set(cur+dir);
  },{passive:false});
  let x0=null,y0=null;
  addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',e=>{
    if(y0===null||!started)return;const dx=x0-e.changedTouches[0].clientX,dy=y0-e.changedTouches[0].clientY;y0=null;
    if(cur===HOB&&Math.abs(dx)>Math.abs(dy)){if(Math.abs(dx)>40)movies.step(dx>0?1:-1);return}
    if(Math.abs(dy)>50&&performance.now()>lock)set(cur+(dy>0?1:-1));
  });
  addEventListener('keydown',e=>{
    if(!started||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;const k=e.key;   // typing in the message box must not change slides
    if(k==='Home'){e.preventDefault();return set(0)}if(k==='End'){e.preventDefault();return set(N-1)}
    if(cur===HOB&&(k==='ArrowRight'||k==='ArrowLeft')){e.preventDefault();movies.step(k==='ArrowRight'?1:-1);return}
    const dn=['ArrowDown','PageDown','ArrowRight',' '].includes(k),up=['ArrowUp','PageUp','ArrowLeft'].includes(k);
    if(!dn&&!up)return;e.preventDefault();const dir=dn?1:-1;
    if(performance.now()>lock)set(cur+dir);
  });
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const i=SL.indexOf(a.getAttribute('href').slice(1));if(i<0)return;e.preventDefault();if(started)set(i);
  }));
})();

/* make every slide fit its screen (short windows scale the content down instead of scrolling) */
function fitSlides(){
  $$('.fit').forEach(f=>{
    f.style.setProperty('--z',1);
    const k=f.children,first=k[0],last=k[k.length-1],cs=getComputedStyle(f);
    const need=(last.offsetTop+last.offsetHeight)-first.offsetTop+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
    f.style.setProperty('--z',need>f.clientHeight+1?Math.max(.45,f.clientHeight/need).toFixed(3):1);
  });
}
fitSlides();addEventListener('resize',fitSlides);addEventListener('load',fitSlides);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitSlides);

/* double-click / double-tap a photo: a sticker pops up like Instagram's heart (cupcakes on Home, blue clouds on About) */
function popBurst(x,y,src,main,mini){
  const add=(w,css)=>{const i=document.createElement('img');i.src=src;i.alt='';i.className='pop';i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;`+css;document.body.appendChild(i);return i};
  const big=add(main,'');
  big.animate([
    {transform:'translate(-50%,-50%) scale(0) rotate(-18deg)',translate:'0 0',opacity:0,offset:0},
    {transform:'translate(-50%,-50%) scale(1.3) rotate(8deg)',translate:'0 0',opacity:1,offset:.2},
    {transform:'translate(-50%,-50%) scale(.94) rotate(-4deg)',translate:'0 0',opacity:1,offset:.34},
    {transform:'translate(-50%,-50%) scale(1) rotate(0deg)',translate:'0 0',opacity:1,offset:.72},
    {transform:'translate(-50%,-50%) scale(1.1) rotate(3deg)',translate:'0 -110px',opacity:0,offset:1}
  ],{duration:1400,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>big.remove();
  for(let k=0;k<7;k++){
    const w=mini[0]+Math.random()*(mini[1]-mini[0]),a=(-150+Math.random()*120)*Math.PI/180,d=90+Math.random()*90,r=(Math.random()-.5)*80;
    const m=add(w,'');
    m.animate([
      {transform:'translate(-50%,-50%) scale(.2) rotate(0deg)',translate:'0 0',opacity:0,offset:0},
      {transform:`translate(-50%,-50%) scale(1) rotate(${r/2}deg)`,translate:`${Math.cos(a)*d*.6}px ${Math.sin(a)*d*.6}px`,opacity:1,offset:.35},
      {transform:`translate(-50%,-50%) scale(.8) rotate(${r}deg)`,translate:`${Math.cos(a)*d}px ${Math.sin(a)*d-50}px`,opacity:0,offset:1}
    ],{duration:1000+Math.random()*500,delay:90+k*45,easing:'cubic-bezier(.2,.7,.3,1)',fill:'both'}).onfinish=()=>m.remove();
  }
}
function onDouble(el,fn){   // works for a mouse double-click and a touch double-tap
  let last=0,lx=0,ly=0;
  el.addEventListener('pointerup',e=>{
    const now=performance.now();
    if(now-last<380&&Math.hypot(e.clientX-lx,e.clientY-ly)<60){last=0;fn(e.clientX,e.clientY)}
    else{last=now;lx=e.clientX;ly=e.clientY}
  });
}
onDouble($('#fig'),(x,y)=>{const back=window.__heroBack&&window.__heroBack();   // normal photo: cupcakes (as before), secret photo: lips
  if(back)popBurst(x,y,SITE_IMG.lips,150,[34,62]);else popBurst(x,y,SITE_IMG.cupcake,120,[26,46])});
/* About photo: a click makes it jump and spin over to the next photo; a double-click pops blue clouds instead */
(function(){
  const p=$('#abPhoto'),flipEl=$('#abFlip');
  const PH=(CONFIG.photos&&CONFIG.photos.length)?CONFIG.photos:[],N=PH.length;
  let idx=0,rot=0,busy=false,t=0,last=0,lx=0,ly=0;
  const face=(c)=>flipEl.querySelector('.'+c);
  window.__resetAbout=()=>{idx=0;rot=0;busy=false;flipEl.getAnimations().forEach(a=>a.cancel());flipEl.style.transform='rotateY(0deg)';
    const put=(el,ph)=>{if(el&&ph)el.innerHTML=`<img alt="${CONFIG.fullName}" draggable="false" src="${ph.src}" style="object-position:${ph.pos||'50% 40%'}">`};put(face('f'),PH[0]);put(face('b'),PH[1])};
  function doFlip(){
    if(busy)return;
    if(N<2){p.animate([{transform:'scale(1)'},{transform:'scale(.95) rotate(-1.5deg)'},{transform:'scale(1.04) rotate(1deg)'},{transform:'scale(1)'}],{duration:520,easing:'ease-out'});return}
    busy=true;idx=(idx+1)%N;
    const a0=rot%360,a1=a0+540,hidden=face(a0===0?'b':'f'),ph=PH[idx];
    hidden.innerHTML=`<img alt="${CONFIG.fullName}" draggable="false" src="${ph.src}" style="object-position:${ph.pos||'50% 40%'}">`;
    rot=a1%360;flipEl.style.transform=`rotateY(${rot}deg)`;       // where it rests afterwards
    flipEl.animate([
      {transform:`translateY(0) scale(1) rotateY(${a0}deg) rotateX(0deg)`},
      {transform:`translateY(-36px) scale(1.12) rotateY(${a0+270}deg) rotateX(-14deg)`,offset:.5},
      {transform:`translateY(0) scale(1) rotateY(${a1}deg) rotateX(0deg)`}
    ],{duration:1200,easing:'cubic-bezier(.45,0,.2,1)'}).onfinish=()=>{busy=false};
  }
  p.addEventListener('pointerup',e=>{
    const now=performance.now();
    if(now-last<320&&Math.hypot(e.clientX-lx,e.clientY-ly)<60){clearTimeout(t);last=0;popBurst(e.clientX,e.clientY,SITE_IMG.cloud,150,[44,78])}
    else{last=now;lx=e.clientX;ly=e.clientY;clearTimeout(t);t=setTimeout(doFlip,300)}
  });
})();

/* Home photo: a hidden flip. Type the secret word on the Home slide (or press and hold the photo): it jumps, spins and shows another photo */
(function(){
  const fig=$('#fig');if(!CONFIG.heroBack)return;
  let rot=0,busy=false,buf='',hold=0;
  window.__heroBack=()=>rot%360===180;
  window.__resetHero=()=>{rot=0;busy=false;const fl=$('#hfFlip');if(fl){fl.getAnimations().forEach(a=>a.cancel());fl.style.transform='rotateY(0deg)'}};
  function doFlip(){
    const fl=$('#hfFlip');if(busy||!fl)return;busy=true;
    const a0=rot%360,a1=a0+540;rot=a1%360;fl.style.transform=`rotateY(${rot}deg)`;
    fl.animate([
      {transform:`translateY(0) scale(1) rotateY(${a0}deg) rotateX(0deg)`},
      {transform:`translateY(-48px) scale(1.08) rotateY(${a0+270}deg) rotateX(-12deg)`,offset:.5},
      {transform:`translateY(0) scale(1) rotateY(${a1}deg) rotateX(0deg)`}
    ],{duration:1300,easing:'cubic-bezier(.45,0,.2,1)'}).onfinish=()=>{busy=false};
  }
  addEventListener('keydown',e=>{
    if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1)return;
    if(!$('#hero').classList.contains('on'))return;
    buf=(buf+e.key.toLowerCase()).slice(-30);
    const code=(CONFIG.secretCode||'').toLowerCase();
    if(code&&buf.endsWith(code)){buf='';doFlip()}
  });
  fig.addEventListener('pointerdown',()=>{clearTimeout(hold);hold=setTimeout(doFlip,1100)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>fig.addEventListener(ev,()=>clearTimeout(hold)));
})();

/* leaving the Home or About slide puts its photo back on the first one (so a reload, or scrolling away and back, always shows it) */
(function(){
  let ht=0,at=0;
  onSlide(cur=>{
    clearTimeout(ht);clearTimeout(at);
    if(SL[cur]!=='hero')ht=setTimeout(()=>window.__resetHero&&__resetHero(),1300);
    if(SL[cur]!=='about')at=setTimeout(()=>window.__resetAbout&&__resetAbout(),1300);
  });
})();

/* owl eyes: the pupils look toward the mouse */
(function(){
  const owl=$('#owl');if(!owl)return;let raf=0,mx=0,my=0;
  const look=()=>{raf=0;const r=owl.getBoundingClientRect();if(!r.width)return;
    const cx=r.left+r.width*.5,cy=r.top+r.height*.26,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260),max=r.width/360*7.5;
    owl.style.setProperty('--px',(dx/d*k*max).toFixed(2)+'px');owl.style.setProperty('--py',(dy/d*k*max).toFixed(2)+'px')};
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(!raf)raf=requestAnimationFrame(look)},{passive:true});
})();

/* owl: hover = opens its wings, click = a movie clue appears */
(function(){
  const owl=$('#owl'),bub=$('#owlBubble');let last=-1,t=0;
  owl.addEventListener('click',()=>{
    owl.classList.remove('hop');void owl.offsetWidth;owl.classList.add('hop');
    const list=(HOBBY.clues&&HOBBY.clues.length)?HOBBY.clues:['Your movie clue goes here.'];
    let i=Math.floor(Math.random()*list.length);if(list.length>1&&i===last)i=(i+1)%list.length;last=i;
    bub.textContent=list[i];bub.classList.add('show');owl.classList.add('open');
    clearTimeout(t);t=setTimeout(()=>{bub.classList.remove('show');owl.classList.remove('open')},6500);
  });
  onSlide(cur=>{if(SL[cur]!=='gallery'){clearTimeout(t);bub.classList.remove('show');owl.classList.remove('open')}});
})();


/* finale: name reveal (replays each time the slide opens), sparks, and letters that lift near the cursor */
(function(){
  const sec=$('#finale'),big=$('#bigEnd'),sp=$('#fnSparks'),chs=[...big.querySelectorAll('.ch')];
  sp.innerHTML=Array.from({length:14},()=>`<i style="left:${Math.random()*100}%;--z:${(2+Math.random()*4).toFixed(1)}px;--d:${(7+Math.random()*8).toFixed(1)}s;--dl:${(Math.random()*8).toFixed(1)}s;--dx:${(Math.random()*160-80).toFixed(0)}px"></i>`).join('');
  onSlide(cur=>{
    if(SL[cur]==='finale'){sec.classList.remove('go');void sec.offsetWidth;sec.classList.add('go')}
    else sec.classList.remove('go');
  });
  sec.addEventListener('mousemove',e=>{
    chs.forEach(c=>{
      const r=c.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),(e.clientY-(r.top+r.height/2))*.6),k=Math.max(0,1-d/(r.width*1.6));
      c.style.setProperty('--ty',(-k*r.height*.09).toFixed(1)+'px');c.style.setProperty('--sc',(1+k*.06).toFixed(3));
    });
  });
  sec.addEventListener('mouseleave',()=>chs.forEach(c=>{c.style.setProperty('--ty','0px');c.style.setProperty('--sc','1')}));
})();

/* custom cursor: dot + trailing ring, no trail */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const d=$('#cur-dot'),r=$('#cur-ring');let mx=0,my=0,rx=0,ry=0;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;document.body.classList.add('cur-on');
    d.style.transform=`translate(${mx}px,${my}px)`;
    r.classList.toggle('hov',!!e.target.closest('a,button,[role=button],.chest,.owl,.hb-p,.etab,.cchip,#abPhoto,#fig img,.pj,label,input,textarea,select'))});
  addEventListener('mousedown',()=>r.classList.add('dn'));addEventListener('mouseup',()=>r.classList.remove('dn'));
  document.addEventListener('mouseleave',()=>document.body.classList.remove('cur-on'));
  (function loop(){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)})();
})();
