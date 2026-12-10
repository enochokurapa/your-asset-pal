import {createFileRoute} from "@tanstack/react-router";
import {publicHead} from "@/lib/public-seo";
import {AssetSeoGuide} from "@/components/asset-seo-guide";
const guide = {
  "heading": "QR code and barcode asset tracking software",
  "intro": "Keep track of physical assets across branches and departments. A unique asset identifier links an item to its record so teams can verify its location, responsible person and status.",
  "sections": [{
    "title": "Assign a unique tag",
    "text": "Use a consistent identifier for each item and place a durable label where it can be scanned without interfering with use. Avoid creating duplicate tags when an item changes location."
  }, {
    "title": "Track custody and location",
    "text": "Record the branch, department, room or custodian responsible for each item. Update records when assets move, and use history to investigate discrepancies."
  }, {
    "title": "Scan assets with a phone",
    "text": "AssetFlow360 includes QR and barcode scanning with mobile camera and photo-based options. Camera availability and reading quality depend on the device, browser and label condition."
  }, {
    "title": "Distinguish tracking from GPS hardware",
    "text": "An asset tag identifies a record when scanned; it is not by itself a real-time GPS transmitter. Choose an appropriate tracking approach based on whether you need periodic verification or continuous location signals."
  }],
  "questions": [{
    "q": "Can a barcode track an asset automatically?",
    "a": "A barcode identifies an asset when read. Staff must scan or update the record to confirm a location or movement unless an additional tracking integration is used."
  }, {
    "q": "Can multiple branches use one register?",
    "a": "AssetFlow360 supports location and branch information so teams can organise records across sites."
  }]
};

export const Route=createFileRoute("/asset-tracking-software")({component:()=> <AssetSeoGuide guide={guide}/>,head:()=>publicHead("/asset-tracking-software",guide.heading+" | AssetFlow360",guide.intro)});
