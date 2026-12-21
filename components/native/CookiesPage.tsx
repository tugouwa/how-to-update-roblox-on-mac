import { LegalPageView } from "./LegalPageView";

export default function CookiesPage(props: Parameters<typeof LegalPageView>[0]) {
  return <LegalPageView {...props} />;
}
