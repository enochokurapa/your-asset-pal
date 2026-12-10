import {createFileRoute} from "@tanstack/react-router";
import {publicHead} from "@/lib/public-seo";
import {AssetSeoGuide} from "@/components/asset-seo-guide";
const guide = {
  "heading": "Physical asset verification and audit software",
  "intro": "Physical asset verification helps organisations compare recorded assets with items actually present. A structured process improves accountability and makes exceptions easier to investigate.",
  "sections": [{
    "title": "Prepare the verification exercise",
    "text": "Define the locations, asset categories, responsible teams and review period. Start with a current register and assign teams to each location."
  }, {
    "title": "Scan and confirm assets",
    "text": "Check asset tags, confirm the recorded location and review the condition of the item. Record differences instead of silently changing historical information."
  }, {
    "title": "Resolve exceptions",
    "text": "Investigate missing, untagged, relocated or damaged items. Agree on corrective actions and update records after appropriate approval."
  }, {
    "title": "Maintain evidence and reporting",
    "text": "Retain verification history, status and reports for management reviews. Use scheduled verification to identify overdue checks and maintain a consistent process."
  }],
  "questions": [{
    "q": "How often should assets be verified?",
    "a": "Frequency depends on risk, internal policy and applicable reporting requirements. Organisations may choose annual checks with more frequent reviews of high-risk items."
  }, {
    "q": "Can staff scan tags on mobile phones?",
    "a": "AssetFlow360 includes live camera and photo-based scanning options. Test the intended devices before a large verification exercise."
  }]
};

export const Route=createFileRoute("/asset-verification-software")({component:()=> <AssetSeoGuide guide={guide}/>,head:()=>publicHead("/asset-verification-software",guide.heading+" | AssetFlow360",guide.intro)});
