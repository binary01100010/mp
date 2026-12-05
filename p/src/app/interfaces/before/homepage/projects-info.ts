type forElements = Record<string, string>;

export interface ProjectsInfo {
  projectName: string;
  projectType: string;
  projectTechno: string;
  projectMotivation: string;
  projectIMG: string;
  projectGitHubLink: string;
  projectTest?: string;
  projectStatus: string;
  projectStatusBtnAllowed: string;
  projectStatusBtnForbidden: string;
  projectPrivateRepo: boolean;
}
