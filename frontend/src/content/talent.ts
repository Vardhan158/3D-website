export type TalentRecord = {
  name: string;
  college: string;
  photo?: string;
  role?: string;
  achievement?: string;
  status: "deployed" | "directHire";
  section: "cp10" | "cp11";
  packageLPA?: number;
  showPackage: boolean;
  consent: boolean;
  verified: boolean;
};

// Populate only with people whose consent and details have been verified.
export const talentRecords: TalentRecord[] = [];
