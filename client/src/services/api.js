import { PROFILE, PROJECTS, SKILLS, EXPERIENCES } from '../data/profile';

const LOCAL_SKILLS = SKILLS.flatMap((group) =>
  group.items.map((name) => ({ _id: `${group.category}-${name}`, name, category: group.category }))
);

export const fetchProjects = async () => PROJECTS;

export const fetchSkills = async () => LOCAL_SKILLS;

export const fetchExperiences = async () => EXPERIENCES;

export const submitContact = async (data) => {
  const subject = encodeURIComponent(data.subject || 'Portfolio Inquiry');
  const body = encodeURIComponent(
    `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
  );
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  return {
    success: true,
    message: `Opening your email client to send to ${PROFILE.email}`,
  };
};
