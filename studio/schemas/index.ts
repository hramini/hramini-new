import mainInfo from './main-info'
import aboutPage from './about-page'
import contactPage from './contact-page'
import experience from './experiences'
import education from './educations'
import skill from './skills'
import knowledge from './knowledges'
import language from './languages'
import portfolio from './portfolios'
import post from './posts'
import recommendation from './recommendations'
import coding from './coding'
import experienceStint from './experience-stint'

export const schemaTypes = [
  // Singletons / Settings
  mainInfo,
  aboutPage,
  contactPage,

  // Collections
  experience,
  education,
  skill,
  knowledge,
  language,
  portfolio,
  post,
  recommendation,
  coding,

  // Objects (referenced by name from document types)
  experienceStint,
]
