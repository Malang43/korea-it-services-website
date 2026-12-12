import { EnterpriseHomePage } from "@/components/koreatech/enterprise-home-page";
import { pageMetadata } from "@/lib/metadata";
import { getPage } from "@/lib/routes";
export const metadata=pageMetadata(getPage("")!,"ko");
export default function Home(){return <EnterpriseHomePage locale="ko"/>;}
