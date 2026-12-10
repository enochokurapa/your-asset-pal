import {createFileRoute} from "@tanstack/react-router";
import {publicHead} from "@/lib/public-seo";
import {AssetSeoGuide} from "@/components/asset-seo-guide";
const guide = {
  "heading": "Fixed asset register and depreciation software",
  "intro": "A reliable fixed asset register helps finance and operations teams account for equipment, furniture, vehicles and other long-lived assets from acquisition through disposal.",
  "sections": [{
    "title": "Record useful asset details",
    "text": "Capture an identifier, description, category, acquisition date, cost, location and custodian. Retain supporting documents in line with your internal recordkeeping policy."
  }, {
    "title": "Keep the register accurate",
    "text": "Review records when assets are transferred, repaired, retired or disposed of. Assign responsibility for updates so the register does not drift away from physical reality."
  }, {
    "title": "Review depreciation",
    "text": "Use depreciation reports to support finance reviews. Useful life, residual value, depreciation method and reporting treatment should follow your organisation’s accounting policy."
  }, {
    "title": "Reconcile and report",
    "text": "Compare the register with physical verification results and finance records. Investigate missing items, duplicate entries and inconsistent locations before finalising reports."
  }],
  "questions": [{
    "q": "What is a fixed asset register?",
    "a": "It is a record of long-term physical assets owned or controlled by an organisation, commonly including identifiers, cost, acquisition date, location and status."
  }, {
    "q": "Does asset register software replace accounting advice?",
    "a": "No. It helps organise and report asset data; accounting policies and statutory reporting still require appropriate review."
  }]
};

export const Route=createFileRoute("/fixed-asset-register-software")({component:()=> <AssetSeoGuide guide={guide}/>,head:()=>publicHead("/fixed-asset-register-software",guide.heading+" | AssetFlow360",guide.intro)});
