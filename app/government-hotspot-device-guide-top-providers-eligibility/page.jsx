import GovernmentHotspotDeviceGuideTopProvidersEligibilityClient from "./GovernmentHotspotDeviceGuideTopProvidersEligibilityClient";
import JsonLd from "../../components/JsonLd";
import { buildMetadata, buildPageSchema } from "../../lib/seo";

const TITLE = "Free Government Hotspot Device Guide: Providers &amp; Eligibility";
const DESCRIPTION =
  "Learn how to get a free government hotspot device, check eligibility, compare top providers, explore internet plans, and discover how to apply for available programs.";
const PATH = "/government-hotspot-device-guide-top-providers-eligibility";
const IMAGE =
  "/assets/Free-Government-Hotspot-Device-Guide-Top-Providers-Eligibility.webp";

const FAQS = [
  {
    q: "Can I get a free hotspot device without a phone?",
    a: "Yes, but it is less common. Most Lifeline providers offer a free smartphone with hotspot capability instead of a separate hotspot device.",
  },
  {
    q: "Do free hotspot devices come with unlimited internet?",
    a: "Most free hotspot programs include a limited amount of high-speed data. After you use that data then your speed may be reduced.",
  },
  {
    q: "Can students get a free hotspot for online classes?",
    a: "Yes, students may qualify through school based programs, public libraries or T-Mobile's Project 10Million.",
  },
  {
    q: "What documents do I need to apply for a free hotspot?",
    a: "You may need proof of identity, proof of address and proof of eligibility. This can include SNAP, Medicaid, SSI, Federal Public Housing Assistance, Tribal benefits or income documents. But requirements vary by provider and state.",
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  image: IMAGE,
});

export default function Page() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: "Article",
    image: IMAGE,
    faqs: FAQS,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: "Government Hotspot Device Guide", path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <GovernmentHotspotDeviceGuideTopProvidersEligibilityClient />
    </>
  );
}
