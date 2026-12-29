export const site = 'https://www.skuindia.ac.in'
export const tour = 'https://sku.clickeffect.in/'
export const apply = site + '/Enquiry'
export const url = path => new URL(path, site).href

export const utility = [
  ['Login', '/admin/Login/Login'], ['Library', 'http://library.skuindia.com'],
  ['360° Virtual Tour', tour], ['UGC Proforma', '/Home/proformaUGC'],
  ['Public Self Disclosure', '/content/upload/disclosure/ugc-sku-public-self-disclosure.pdf'],
  ['SKU My Radio', null],
]
export const journals = [
  ['SKU Shodh Sanchar', 'https://www.skushodhsanchar.com/'],
  ['SKU Pharmaceutical Review', 'https://www.skupharma.in/'],
  ['SKU Journal of Lex Vibrent', 'https://www.skujlv.com/'],
  ['SKU Journal of Engineering Research', 'https://www.skujer.com/'],
]
export const sections = {
  About: [['About the university', '/about-university'], ['Administration', '/Administration'], ['Approvals & recognitions', '/approval-and-recognitions']],
  Faculty: [['Engineering & Technology', '/faculty/engineering-and-technology'], ['Science', '/Course-details/2'], ['Management', '/Course-details/8'], ['Law', '/faculty/law'], ['Nursing', '/Course-details/26']],
  Academics: [['Academic calendar', '/academic-calander'], ['Teaching staff', '/teaching-staff-details'], ['Scheme & syllabus', '/Search-Course-Syllabus']],
  Admissions: [['Undergraduate programmes', '/Course-admission/1'], ['Postgraduate programmes', '/Course-admission/2'], ['Diploma programmes', '/Course-admission/3'], ['Doctoral programmes', '/Course-admission/5'], ['Admission enquiry', '/Enquiry']],
  'R&D/Research': [['Research & Development Cell', '/research-and-development-cell'], ['Research papers', '/research-papers'], ['Patents', '/research-patent']],
  'Life@SKU': [['Sports facilities', '/Sports-Facility'], ['Innovation labs', '/Innovation-Labs'], ['Student counselling', '/counselling-well-being-cell']],
  'Information Corner': [['Event gallery', '/event-gallery'], ['Print media', '/media-gallery'], ['Current openings', '/carrier']],
  Placement: [['Training & placements', '/training-and-placements']],
}

