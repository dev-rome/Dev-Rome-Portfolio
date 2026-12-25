type Site = {
  name: string;
  role: string;
  location: string;
  status: string;
  email: string;
  github: string;
  linkedin: string;
  /** Path to the PDF in /public. Résumé links stay hidden until this is set. */
  resume?: string;
};

export const site: Site = {
  name: "Jerome Haynes",
  role: "Front-end Engineer",
  location: "New York",
  status: "Open to full-time front-end roles",
  email: "info.devrome@gmail.com",
  github: "https://github.com/dev-rome",
  linkedin: "https://www.linkedin.com/in/jerome-haynes/",
};
