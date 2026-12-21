import { LegalPageView } from "./LegalPageView";

export default function PrivacyPage(props: Parameters<typeof LegalPageView>[0]) {
  return <LegalPageView {...props} />;
}
