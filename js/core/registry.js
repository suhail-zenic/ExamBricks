// Where pages register themselves. The router, the renderer and the site
// search all read from here, so adding a page never means editing them.

// Page id -> its sections, each a list of text lines. The classic pages build
// their markup from these lines; every page is searched by them.
const sections={}
// Page id -> the name shown in the browser tab.
const pageTabs={}

// Classic pages (home, about, tests, ielts, features): the copy comes from
// js/content/ and each section has a template here, keyed by page id + index.
const heroes={}
const sectionTemplates={}
function registerPage(id,tab,copy){
 pageTabs[id]=tab
 sections[id]=copy
}

// Illustrated pages (How It Works, FAQs, Our Product...). Each has:
//  tab, kicker, title, intro, buttons  the hero copy
//  scene(prefix)                       the hero drawing
//  bodies                              one function per section after the hero
//  search                              the searchable text of those sections
const sitePages={}
function registerSitePage(id,page){
 sitePages[id]=page
 registerPage(id,page.tab,[[page.title.join(' '),page.intro],...page.search].map(lines=>lines.map(stripTags)))
}
