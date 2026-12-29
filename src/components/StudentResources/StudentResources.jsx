import "./StudentResources.css";
import Icon from '../Icon'
import { url } from '../../data/navigation'

const registrationText = 'All students of academic year process for their registration form here.'
const resources = [
  { theme: 'degree', icon: 'cap', title: 'Degree Certificate Application Form', links: [['Click to Apply', '/Degree-Application']] },
  { theme: 'visit', title: '360° Virtual Tour', links: [['Explore Now', '/Home/VirtualTour360']] },
  { theme: 'registration', icon: 'form', title: 'REGISTRATION FORM', description: registrationText, links: [['Click to Register', '/Registration/RegistrationForm'], ['Reprint', '/Registration/PrintRegistrationReport'], ['Pay', '/Registration/Reg_payment']] },
  { theme: 'enquiry', title: 'ADMISSION ENQUIRY', description: registrationText, links: [['Enquiry Now', '/Enquiry']] },
  { theme: 'syllabus', icon: 'book', title: 'SYLLABUS', links: [['Click here Find Latest Syllabus', '/Course/Syllabus']] },
  { theme: 'calendar', icon: 'calendar', title: 'Exam Timetable & Academic Calendar', links: [['Find Exam Schedule', '/Course/TimeTable'], ['View Academic Calendar', '/academic-calander']] },
  { theme: 'gallery', icon: 'globe', title: 'MEDIA & GALLERY', description: 'For University events and media information visit below links.', links: [['View Media Gallery', '/Media-Gallery'], ['View Event Gallery', '/event-gallery']] },
  { theme: 'awards', icon: 'award', title: 'Awards And Certificates', links: [['View Certificate & Awards', null]] },
]

export default function StudentResources() {
  return (
    <section aria-label="Student resources" className="resources grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
      {resources.map(({ theme, icon, title, description, links }) => (
        <article className={'resource-card resource-' + theme} key={theme}>
          {icon && <span className="resource-art"><Icon name={icon} size={128}/></span>}
          <h2>{title}</h2>
          {description && <p>{description}</p>}
          <div className="resource-actions flex flex-wrap gap-2">
            {links.map(([label, path]) => path
              ? <a key={label} href={url(path)}>{label}</a>
              : <button key={label} disabled title="The university has not published an awards link">{label}</button>)}
          </div>
        </article>
      ))}
    </section>
  )
}
