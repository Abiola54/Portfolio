const projects = [
  {
    title: 'Eventra', date: '2026-05-07', type: 'Development · Event discovery', tone: '#ebe1fc',
    description: 'Sometimes you know which artist you want to see. Other times, you just have a free weekend. I built Eventra to support both kinds of search. I connected the React app to Ticketmaster’s Discovery API so people can filter events by city, date and category, compare venues and go straight to tickets.',
    repo: 'Abiola54/eventra-web', images: ['eventra.svg'], alt: 'Illustration of the Eventra homepage and event search form', live: 'https://eventra-web-rust.vercel.app'
  },
  {
    title: 'SubSync', date: '2024-01', type: 'UI/UX Design · Subscription management', tone: '#d8e4ff',
    description: 'Which subscriptions am I still paying for, and when will they renew? I designed SubSync’s website around those two questions. My Figma prototypes show how the Chrome extension captures subscriptions, how to add others by hand and where to check upcoming charges. I worked with developers to turn those flows into the finished site.',
    live: 'https://web.mysubsync.com/', images: ['subsync.png', 'features.png', 'pricing.png']
  },
  {
    title: 'Oak & Olive', date: '2026-05-28', type: 'UI/UX Design · Development', tone: '#f1dbcd',
    description: 'A photography studio needs to show its work and help clients book a session. I paired a photo-led homepage with a dedicated gallery and a reservation page. I designed the layouts in Figma and built the site in HTML and CSS.',
    images: ['oak.jpg', 'gallery.jpg'], repo: 'Abiola54/photography-portfolio-website', live: 'https://moonlit-swan-e66b7f.netlify.app'
  },
  {
    title: 'Savify', date: '2026-03', type: 'Development · Pug · JavaScript', tone: '#c4e4d4',
    description: 'On a team building a savings app, I wrote Pug templates for the admin and user dashboards, savings goals and transaction history. The views show current balances alongside targets and handle cases where a user has no goals or transactions yet. The illustration uses sample figures.',
    repo: 'Rahdeg/savify', contribution: 'https://github.com/Rahdeg/savify/commit/bd7c62a220d6a9ae62ea4cec57ff127622a01be2',
    images: ['savify.svg'], alt: 'Illustrative savings goal showing £1,500 saved towards a £2,000 target'
  },
  {
    title: 'SmartVend', date: '2026-10', type: 'Development · React · Material UI', tone: '#cee5e4',
    description: 'Staff at G&J CNC Services needed to check stock, manage purchase orders and run reports. I designed and built their React portal, connected it to the existing SQL Server database and helped roll it out to a second site.',
    images: ['smartvend.svg'], alt: 'SmartVend architecture overview connecting React to SQL Server through a REST API'
  },
  {
    title: 'E-commerce test research', date: '2026-08', type: 'Development · Java · EvoSuite', tone: '#f0dfcc',
    description: 'For my MSc dissertation, I built a Java checkout system and used EvoSuite to generate tests for pricing, discounts, coupons and checkout. I compared two ways of scoring how easy the tests were to read. Across eight examples, software metrics came closer to the average human rating in five cases and a language model came closer in three.',
    repo: 'Abiola54/EcommerceProject', images: ['readability.svg'], alt: 'Readability scores out of ten for eight generated tests, comparing human ratings, software metrics and a language model'
  },
  {
    title: 'Jambox', date: '2024-08', type: 'UI/UX Design · Music dashboard', tone: '#ddd6f5',
    description: 'I designed a music dashboard for listeners who want to discover songs while they listen. The player stays at the bottom so the playback controls remain within reach while listeners browse artists, playlists and trending tracks.',
    images: ['jambox.jpg']
  },
  {
    title: 'EDU', date: '2024-04', type: 'UI/UX Design · Education dashboard', tone: '#d2e7e8',
    description: 'I designed this school dashboard around the information staff need during the day. The timetable takes centre stage, with attendance and student information alongside it for quick reference.',
    images: ['edu.jpg']
  }
]

// Use the latest documented month of work, with days to order projects in the same month.
projects.sort((a, b) => b.date.localeCompare(a.date))

const gallery = document.querySelector('#projects')
const dialog = document.querySelector('dialog')
const article = dialog.querySelector('article')
const filters = document.querySelectorAll('.filters button')

function showProject(project) {
  article.innerHTML = `<h2 id="project-title">${project.title}</h2>
    <p>${project.description}</p>
    ${project.live ? `<a class="textlink" href="${project.live}">Visit live site</a>` : ''}
    ${project.repo ? `<a class="textlink" href="https://github.com/${project.repo}">View code on GitHub</a>` : ''}
    ${project.contribution ? `<a class="textlink" href="${project.contribution}">See my contribution</a>` : ''}
    ${project.images.map(file => `<img src="assets/${file}" alt="${project.alt || project.title + ' — ' + file.split('.')[0] + ' screen'}">`).join('')}`
  dialog.showModal()
  dialog.scrollTop = 0
}

for (const project of projects) {
  const card = document.createElement('button')
  card.className = 'project'
  card.setAttribute('aria-haspopup', 'dialog')
  card.style.setProperty('--tone', project.tone)
  card.innerHTML = `<span class="cover"><img loading="lazy" src="assets/${project.images[0]}" alt=""></span>
    <strong>${project.title}</strong>
    <small>${project.type}</small>`
  card.onclick = () => showProject(project)
  gallery.append(card)
}

filters.forEach(filter => {
  filter.onclick = () => {
    filters.forEach(button => button.setAttribute('aria-pressed', button === filter))
    projects.forEach((project, index) => {
      gallery.children[index].hidden = filter.textContent !== 'All' && !project.type.includes(filter.textContent)
    })
  }
})

dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}

const copy = document.querySelector('#copy')
const email = document.querySelector('.mail a')
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(email.textContent)
    copy.textContent = 'Copied!'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(email)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = 'Email selected'
  }
  setTimeout(() => { copy.textContent = 'Copy email' }, 2400)
}

const links = document.querySelectorAll('nav a[href^="#"]')
function updateNavigation() {
  let active = links[0]
  for (const link of links) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight / 3) active = link
    link.removeAttribute('aria-current')
  }
  active.setAttribute('aria-current', 'location')
}
addEventListener('scroll', updateNavigation, {passive:true})
updateNavigation()
