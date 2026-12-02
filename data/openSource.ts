export type Contribution = {
  repo: string;
  title: string;
  description: string;
  href: string;
  tags: string[];
  merged: string;
};

export const contributions: Contribution[] = [
  {
    repo: "ohmyzsh/ohmyzsh",
    title: "fix(uninstall): prompt before restoring pre-OMZ zshrc backup",
    description:
      "Fixed Oh My Zsh's uninstall script so it asks before restoring an old .zshrc backup. It used to overwrite people's current config without warning, and some users lost years of settings. Now it confirms first and shows both file paths if you decline.",
    href: "https://github.com/ohmyzsh/ohmyzsh/pull/13849",
    tags: ["Shell", "Open source"],
    merged: "Nov 2026",
  },
  {
    repo: "ohmyzsh/ohmyzsh",
    title: "chore(install): quote vars and defensive programming",
    description:
      "Made Oh My Zsh's install script more robust with a defensive programming cleanup, so it handles edge cases more safely. Nothing changes for normal installs.",
    href: "https://github.com/ohmyzsh/ohmyzsh/pull/13840",
    tags: ["Shell", "Open source"],
    merged: "Jun 2026",
  },
];
