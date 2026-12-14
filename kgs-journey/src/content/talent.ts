export type TalentStory = {
  name: string;
  checkpoint: 10 | 11;
  title: string;
  detail: string;
  consent: boolean;
  verified: boolean;
};

// Add a story only after the person has approved publication and the details are verified.
export const talentStories: TalentStory[] = [];

export const approvedTalentStories = talentStories.filter(
  (story) => story.consent && story.verified,
);
