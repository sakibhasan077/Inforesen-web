import { SmmPanelServicesIntro } from "./smm-panel-services-intro";
import { SmmFacebookShowcase } from "./smm-facebook-showcase";
import { SmmPlatformSelector } from "./smm-platform-selector";

export default function SmmPanelServices() {
  return (
    <>
      <SmmPanelServicesIntro />
      <SmmPlatformSelector />
      <SmmFacebookShowcase />
    </>
  );
}