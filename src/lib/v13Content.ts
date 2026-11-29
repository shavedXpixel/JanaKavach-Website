import { Language } from "./translations";

export interface WarningSystemDictionary {
  tag: string;
  title: string;
  subtitle: string;
  verifiedBadge: string;
  workflowTitle: string;
  workflowSteps: string[];
  points: { title: string; desc: string }[];
  caveatNotice: string;
}

export interface SafetyGuidesDictionary {
  tag: string;
  title: string;
  subtitle: string;
  categories: { id: string; title: string; desc: string }[];
  highlights: string[];
  reviewDisclaimer: string;
}

export interface FaqDictionary {
  tag: string;
  title: string;
  subtitle: string;
  items: { q: string; a: string; scope: "Offline" | "Cloud" | "General" }[];
}

export const v13Content: Record<
  Language,
  {
    warningSystem: WarningSystemDictionary;
    safetyGuides: SafetyGuidesDictionary;
    faq: FaqDictionary;
  }
> = {
  en: {
    warningSystem: {
      tag: "Cloud-Connected Advisories",
      title: "Manual District-Based Audible Disaster Warnings",
      subtitle:
        "Authorized Pilot Leads can manually compose and publish targeted disaster warnings from the Officer Dashboard to subscribed citizen Android devices across Odisha.",
      verifiedBadge: "Physically Verified on Multiple Android Phones",
      workflowTitle: "End-to-End Manual Warning Delivery Workflow",
      workflowSteps: [
        "Officer Dashboard",
        "District Targeting",
        "Cloud Backend",
        "Firebase",
        "Citizen Phones",
      ],
      points: [
        {
          title: "Authorized Pilot Lead Publishing",
          desc: "Only authenticated Pilot Leads can manually publish warnings; automated IMD, NDMA, or SACHET broadcasting is disabled in this release.",
        },
        {
          title: "1, Multiple, or All 30 Odisha Districts",
          desc: "Warnings can target a single district, a selected cluster of coastal or inland districts, or all 30 districts of Odisha.",
        },
        {
          title: "District Subscriptions & Explicit Consent",
          desc: "Citizens choose which districts to subscribe to and grant explicit notification consent before receiving advisories.",
        },
        {
          title: "Custom Audible Warning Notifications",
          desc: "High-visibility audible warning alerts with default notification sound fallback on supported Android devices.",
        },
        {
          title: "Background Notification Reception",
          desc: "Delivered via Firebase Cloud Messaging (FCM) so warnings can arrive even when the app is in the background or screen is locked (when connected).",
        },
        {
          title: "English & Odia Warning Instructions",
          desc: "Bilingual advisory titles and actionable safety instructions tailored for Odisha communities.",
        },
        {
          title: "Warning History & Acknowledgement",
          desc: "Citizens can review past advisories in-app and record receipt acknowledgements for officer visibility.",
        },
        {
          title: "Multi-Device Delivery Verified",
          desc: "Cloud-connected FCM warning delivery and audible playback have been physically tested across multiple Android phones.",
        },
      ],
      caveatNotice:
        "Important Notice: Notification delivery depends on active internet connectivity, Android notification permissions, battery optimization settings, and cloud availability. Delivery is not guaranteed for every device, and automatic IMD/NDMA/SACHET broadcasting is disabled.",
    },
    safetyGuides: {
      tag: "Bundled In-App Knowledge",
      title: "11 Complete Offline Disaster Safety Guides",
      subtitle:
        "Full English and Odia safety instructions are bundled directly inside the Android APK—no internet connection or prior downloads required.",
      categories: [
        {
          id: "cyclone",
          title: "1. Cyclone",
          desc: "Pre-landfall checks, storm surge precautions, indoor shelter dos and don'ts.",
        },
        {
          id: "flood",
          title: "2. Flood & Saline Inundation",
          desc: "Water contamination safety, electrical isolation, and evacuation readiness.",
        },
        {
          id: "lightning",
          title: "3. Lightning Protection",
          desc: "30-30 rule, safe indoor shelter posture, and outdoor agricultural precautions.",
        },
        {
          id: "heatwave",
          title: "4. Heat Wave",
          desc: "ORS hydration protocols, peak-hour work avoidance, and heatstroke recognition.",
        },
        {
          id: "earthquake",
          title: "5. Earthquake",
          desc: "Drop, Cover, and Hold On guidance and post-tremor structural checks.",
        },
        {
          id: "fire",
          title: "6. Fire Safety",
          desc: "Smoke escape steps, LPG cylinder safety, and domestic fire precautions.",
        },
        {
          id: "tsunami",
          title: "7. Tsunami",
          desc: "Coastal natural warning signs and immediate movement to higher ground.",
        },
        {
          id: "preparedness",
          title: "8. Emergency Preparedness",
          desc: "72-hour emergency kit checklist, documents, dry rations, and torch readiness.",
        },
        {
          id: "drowning",
          title: "9. Drowning & Water Safety",
          desc: "Safe rescue boundaries (reach/throw, don't go) and floodwater hazards.",
        },
        {
          id: "snakebite",
          title: "10. Snakebite First Aid",
          desc: "Immobilization, calm transport to anti-venom facility, and harmful myths to avoid.",
        },
        {
          id: "family",
          title: "11. Family Preparedness",
          desc: "Household emergency contacts, meeting points, and elder/child care plans.",
        },
      ],
      highlights: [
        "Actual safety instructions displayed natively inside the application",
        "Complete English and Odia bilingual instruction coverage",
        "Guide content bundled directly into the Android APK",
        "Zero internet connection or previous downloads required",
        "Original authoritative public reference links remain accessible",
        "Structured preparedness, precautions, dos, and don'ts per hazard",
      ],
      reviewDisclaimer:
        "Content Notice: These 11 guides are independently written summaries informed by authoritative public guidance and remain pending formal expert and linguistic review. They do not carry official OSDMA, NDMA, or government certification.",
    },
    faq: {
      tag: "Frequently Asked Questions",
      title: "Clear Answers on Offline & Cloud Capabilities",
      subtitle:
        "Understand what works completely offline on your phone and what relies on internet connectivity.",
      items: [
        {
          q: "What is JanaKavach?",
          a: "JanaKavach (ଜନକବଚ) is an independent, offline-first disaster management and citizen assistance research prototype designed for Odisha. It combines 11 native bilingual offline safety guides, shelter discovery, incident reporting, weather, and manual district-based disaster warnings.",
          scope: "General",
        },
        {
          q: "Does JanaKavach work without internet?",
          a: "Yes for core preparedness. All 11 bilingual safety guides, previously cached shelter listings, cached bulletins, and local incident draft recording work completely offline without internet.",
          scope: "Offline",
        },
        {
          q: "How do I receive disaster warnings?",
          a: "Subscribe to your district(s) inside the app and grant notification permission with explicit consent. When an authorized Pilot Lead manually publishes a warning for your district, it is delivered via Firebase Cloud Messaging when your phone has internet access.",
          scope: "Cloud",
        },
        {
          q: "Can I subscribe to multiple districts?",
          a: "Yes. You can subscribe to one district, multiple districts (for example, your home and workplace districts), or monitor advisories across Odisha's 30 districts.",
          scope: "Cloud",
        },
        {
          q: "Why should notification permission be enabled?",
          a: "Android requires notification permission so JanaKavach can display audible disaster warnings immediately when a district advisory arrives from the cloud backend.",
          scope: "Cloud",
        },
        {
          q: "Will warnings arrive when my screen is locked?",
          a: "Yes, on supported Android devices with active internet connectivity, background data enabled, and notification permissions granted, Firebase Cloud Messaging can wake the notification channel while the screen is locked. Delivery is not guaranteed on all devices.",
          scope: "Cloud",
        },
        {
          q: "Can warnings arrive when my phone is switched off?",
          a: "No. A powered-off phone cannot receive cellular or Wi-Fi data notifications. Always keep backup community alert sources and dial 112 for emergencies.",
          scope: "Offline",
        },
        {
          q: "Which disaster safety guides are available offline?",
          a: "All 11 native categories are bundled in the APK: Cyclone, Flood & Saline Inundation, Lightning Protection, Heat Wave, Earthquake, Fire Safety, Tsunami, Emergency Preparedness, Drowning Prevention & Water Safety, Snakebite First Aid, and Family Disaster Preparedness.",
          scope: "Offline",
        },
        {
          q: "Does JanaKavach support Odia?",
          a: "Yes. Both the Android application and this website support instant switching between English and ଓଡ଼ିଆ (Odia), including all 11 offline safety guides and warning instructions.",
          scope: "General",
        },
        {
          q: "Is JanaKavach an official government application?",
          a: "No. JanaKavach is an independent academic/student research prototype developed for the Odisha AI Hackathon. It is not affiliated with OSDMA, NDMA, or Emergency 112, and submissions are not monitored by official responders.",
          scope: "General",
        },
        {
          q: "Is JanaKavach free?",
          a: "Yes. JanaKavach is completely free (₹0) with no paid subscriptions, no advertisements, and no commercial tracking.",
          scope: "General",
        },
        {
          q: "How do I update an older JanaKavach installation?",
          a: "Download the latest signed APK signed with the same Verified RSA 4096-bit keystore (when distribution is enabled) and install it over your existing app. Existing notification registrations and local preferences are preserved across upgrades.",
          scope: "General",
        },
      ],
    },
  },
  or: {
    warningSystem: {
      tag: "କ୍ଲାଉଡ୍-ସଂଯୁକ୍ତ ସତର୍କତା",
      title: "ମାନୁଆଲ୍ ଜିଲ୍ଲା-ଭିତ୍ତିକ ଶ୍ରାବ୍ୟ ବିପର୍ଯ୍ୟୟ ଚେତାବନୀ",
      subtitle:
        "ଅନୁମୋଦିତ Pilot Lead ଅଧିକାରୀମାନେ ଡ୍ୟାସବୋର୍ଡରୁ ଓଡ଼ିଶାର ଜିଲ୍ଲାଗୁଡ଼ିକ ପାଇଁ ମାନୁଆଲ୍ ବିପର୍ଯ୍ୟୟ ଚେତାବନୀ ପ୍ରକାଶ କରିପାରିବେ।",
      verifiedBadge: "ଏକାଧିକ ଆଣ୍ଡ୍ରଏଡ୍ ଫୋନରେ ଭୌତିକ ଭାବରେ ଯାଞ୍ଚ ହୋଇଛି",
      workflowTitle: "ମାନୁଆଲ୍ ଚେତାବନୀ ପ୍ରେରଣ ପ୍ରକ୍ରିୟା",
      workflowSteps: [
        "ଅଫିସର୍ ଡ୍ୟାସବୋର୍ଡ",
        "ଜିଲ୍ଲା ଚୟନ",
        "କ୍ଲାଉଡ୍ ବ୍ୟାକଏଣ୍ଡ୍",
        "ଫାୟାରବେସ୍ (FCM)",
        "ନାଗରିକ ଫୋନ୍",
      ],
      points: [
        {
          title: "ଅନୁମୋଦିତ Pilot Lead ପ୍ରକାଶନ",
          desc: "କେବଳ ଅନୁମୋଦିତ Pilot Lead ମାନୁଆଲ୍ ଚେତାବନୀ ପଠାଇପାରିବେ; ସ୍ୱୟଂଚାଳିତ IMD/NDMA/SACHET ପ୍ରସାରଣ ନିଷ୍କ୍ରିୟ ରହିଛି।",
        },
        {
          title: "୧, ଏକାଧିକ ବା ସମସ୍ତ ୩୦ଟି ଜିଲ୍ଲା",
          desc: "ଗୋଟିଏ ଜିଲ୍ଲା, ଏକାଧିକ ଜିଲ୍ଲା କିମ୍ବା ଓଡ଼ିଶାର ସମସ୍ତ ୩୦ଟି ଜିଲ୍ଲାକୁ ଲକ୍ଷ୍ୟ କରି ଚେତାବନୀ ପଠାଯାଇପାରିବ।",
        },
        {
          title: "ଜିଲ୍ଲା ସବସ୍କ୍ରିପସନ୍ ଓ ସ୍ପଷ୍ଟ ସମ୍ମତି",
          desc: "ନାଗରିକମାନେ ନିଜ ପସନ୍ଦର ଜିଲ୍ଲା ଚୟନ କରି ସ୍ପଷ୍ଟ ନୋଟିଫିକେସନ୍ ସମ୍ମତି ଦେବା ପରେ ଚେତାବନୀ ପାଆନ୍ତି।",
        },
        {
          title: "ଶ୍ରାବ୍ୟ ଚେତାବନୀ ନୋଟିଫିକେସନ୍",
          desc: "ସମର୍ଥିତ ଆଣ୍ଡ୍ରଏଡ୍ ଫୋନରେ କଷ୍ଟମ୍ ଶବ୍ଦ ଏବଂ ଡିଫଲ୍ଟ ସାଉଣ୍ଡ୍ ଫଲବ୍ୟାକ୍ ସହ ଚେତାବନୀ ବାଜେ।",
        },
        {
          title: "ବ୍ୟାକଗ୍ରାଉଣ୍ଡ ନୋଟିଫିକେସନ୍ ଗ୍ରହଣ",
          desc: "Firebase Cloud Messaging ମାଧ୍ୟମରେ ଆପ୍ ବନ୍ଦ ଥିଲେ ବା ସ୍କ୍ରିନ୍ ଲକ୍ ଥିଲେ ମଧ୍ୟ (ଇଣ୍ଟରନେଟ୍ ଥିଲେ) ଚେତାବନୀ ପହଞ୍ଚେ।",
        },
        {
          title: "ଓଡ଼ିଆ ଓ ଇଂରାଜୀ ନିର୍ଦ୍ଦେଶାବଳୀ",
          desc: "ଓଡ଼ିଶାର ଜନସାଧାରଣଙ୍କ ପାଇଁ ସହଜ ଓଡ଼ିଆ ଓ ଇଂରାଜୀ ଭାଷାରେ ସତର୍କତା ନିର୍ଦ୍ଦେଶାବଳୀ।",
        },
        {
          title: "ଚେତାବନୀ ଇତିହାସ ଓ ସ୍ୱୀକୃତି",
          desc: "ଆପରେ ପୁରୁଣା ଚେତାବନୀ ଦେଖିବା ଏବଂ ପ୍ରାପ୍ତି ସ୍ୱୀକୃତି ରେକର୍ଡ କରିବାର ସୁବିଧା।",
        },
        {
          title: "ଏକାଧିକ ଫୋନରେ ପରୀକ୍ଷିତ",
          desc: "ଏକାଧିକ ଆଣ୍ଡ୍ରଏଡ୍ ଫୋନରେ ନୋଟିଫିକେସନ୍ ପହଞ୍ଚିବା ଓ ଶବ୍ଦ ବାଜିବା ପ୍ରତ୍ୟକ୍ଷ ଭାବରେ ଯାଞ୍ଚ ହୋଇଛି।",
        },
      ],
      caveatNotice:
        "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସୂଚନା: ଚେତାବନୀ ପହଞ୍ଚିବା ଇଣ୍ଟରନେଟ୍ ସଂଯୋଗ, ଫୋନ୍ ଅନୁମତି, ବ୍ୟାଟେରୀ ସେଟିଂସ୍ ଏବଂ କ୍ଲାଉଡ୍ ଉପଲବ୍ଧତା ଉପରେ ନିର୍ଭର କରେ। ପ୍ରତ୍ୟେକ ଡିଭାଇସରେ ପହଞ୍ଚିବାର ଗ୍ୟାରେଣ୍ଟି ନାହିଁ ଏବଂ ସ୍ୱୟଂଚାଳିତ IMD/NDMA/SACHET ପ୍ରସାରଣ ବନ୍ଦ ଅଛି।",
    },
    safetyGuides: {
      tag: "ଆପ୍ ଭିତରେ ସଂଲଗ୍ନ ଜ୍ଞାନ",
      title: "୧୧ଟି ସମ୍ପୂର୍ଣ୍ଣ ଅଫଲାଇନ୍ ବିପର୍ଯ୍ୟୟ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ",
      subtitle:
        "ସମସ୍ତ ୧୧ଟି ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ଓଡ଼ିଆ ଏବଂ ଇଂରାଜୀରେ APK ମଧ୍ୟରେ ସଂଲଗ୍ନ ଅଛି — ଇଣ୍ଟରନେଟ୍ ବା ପୂର୍ବ ଡାଉନଲୋଡ୍ ଆବଶ୍ୟକ ନାହିଁ।",
      categories: [
        { id: "cyclone", title: "୧. ବାତ୍ୟା", desc: "ବାତ୍ୟା ପୂର୍ବ ପ୍ରସ୍ତୁତି, ଜୁଆର ସତର୍କତା ଓ ସୁରକ୍ଷିତ ଆଶ୍ରୟ।" },
        { id: "flood", title: "୨. ବନ୍ୟା ଓ ଲୁଣାପାଣି ପ୍ଲାବନ", desc: "ପାନୀୟ ଜଳ ସୁରକ୍ଷା, ବିଦ୍ୟୁତ୍ ବିଚ୍ଛିନ୍ନତା ଓ ଉଦ୍ଧାର ପ୍ରସ୍ତୁତି।" },
        { id: "lightning", title: "୩. ବଜ୍ରପାତ ସୁରକ୍ଷା", desc: "୩୦-୩୦ ନିୟମ, ଘର ଭିତରେ ସୁରକ୍ଷା ଓ ବାହ୍ୟ ସତର୍କତା।" },
        { id: "heatwave", title: "୪. ଅଂଶୁଘାତ (ଗ୍ରୀଷ୍ମ ପ୍ରବାହ)", desc: "ORS ବ୍ୟବହାର, ଖରା ସମୟ ବର୍ଜନ ଓ ପ୍ରାଥମିକ ଚିକିତ୍ସା।" },
        { id: "earthquake", title: "୫. ଭୂମିକମ୍ପ", desc: "Drop, Cover, Hold On ପଦକ୍ଷେପ ଓ ପରବର୍ତ୍ତୀ ଯାଞ୍ଚ।" },
        { id: "fire", title: "୬. ଅଗ୍ନି ସୁରକ୍ଷା", desc: "ଧୂଆଁରୁ ରକ୍ଷା, LPG ସିଲିଣ୍ଡର ସୁରକ୍ଷା ଓ ଜରୁରୀ ପଦକ୍ଷେପ।" },
        { id: "tsunami", title: "୭. ସୁନାମି", desc: "ଉପକୂଳବର୍ତ୍ତୀ ପ୍ରାକୃତିକ ସଙ୍କେତ ଓ ଉଚ୍ଚ ସ୍ଥାନକୁ ସ୍ଥାନାନ୍ତର।" },
        { id: "preparedness", title: "୮. ଜରୁରୀକାଳୀନ ପ୍ରସ୍ତୁତି", desc: "୭୨-ଘଣ୍ଟିଆ ଜରୁରୀ କିଟ୍, ଦସ୍ତାବିଜ୍ ଓ ଶୁଖିଲା ଖାଦ୍ୟ।" },
        { id: "drowning", title: "୯. ବୁଡ଼ିଯିବା ଓ ଜଳ ସୁରକ୍ଷା", desc: "ନିରାପଦ ଉଦ୍ଧାର ନିୟମ ଓ ବନ୍ୟାପାଣି ସତର୍କତା।" },
        { id: "snakebite", title: "୧୦. ସାପ କାମୁଡ଼ା ପ୍ରାଥମିକ ଚିକିତ୍ସା", desc: "ଅଙ୍ଗ ସ୍ଥିର ରଖିବା, ଡାକ୍ତରଖାନା ନେବା ଓ ଅନ୍ଧବିଶ୍ୱାସ ବର୍ଜନ।" },
        { id: "family", title: "୧୧. ପାରିବାରିକ ବିପର୍ଯ୍ୟୟ ପ୍ରସ୍ତୁତି", desc: "ଜରୁରୀ ଫୋନ୍ ନମ୍ବର, ମିଳନ ସ୍ଥଳ ଓ ବୟସ୍କ/ଶିଶୁ ଯତ୍ନ।" },
      ],
      highlights: [
        "ଆପ୍ ଭିତରେ ସମ୍ପୂର୍ଣ୍ଣ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ଉପଲବ୍ଧ",
        "ଓଡ଼ିଆ ଏବଂ ଇଂରାଜୀ ଦୁଇଟି ଭାଷାରେ ଉପଲବ୍ଧ",
        "ସମସ୍ତ ତଥ୍ୟ APK ମଧ୍ୟରେ ସଂଲଗ୍ନ ଅଛି",
        "ପଢ଼ିବା ପାଇଁ କୌଣସି ଇଣ୍ଟରନେଟ୍ ବା ଡାଉନଲୋଡ୍ ଆବଶ୍ୟକ ନାହିଁ",
        "ମୂଳ ସରକାରୀ ଓ ପ୍ରାମାଣିକ ଉତ୍ସ ଲିଙ୍କ୍ ଉପଲବ୍ଧ",
        "କ’ଣ କରିବେ ଓ କ’ଣ ନକରିବେ ତାହାର ସ୍ପଷ୍ଟ ତାଲିକା",
      ],
      reviewDisclaimer:
        "ସୂଚନା: ଏହି ୧୧ଟି ନିର୍ଦ୍ଦେଶାବଳୀ ପ୍ରାମାଣିକ ସର୍ବସାଧାରଣ ତଥ୍ୟ ଆଧାରରେ ସ୍ୱତନ୍ତ୍ର ଭାବେ ଲିଖିତ ଏବଂ ବିଶେଷଜ୍ଞ ଓ ଭାଷାଗତ ସମୀକ୍ଷା ଅପେକ୍ଷାରେ ଅଛି। ଏହାର କୌଣସି ସରକାରୀ OSDMA ବା NDMA ପ୍ରମାଣପତ୍ର ନାହିଁ।",
    },
    faq: {
      tag: "ସାଧାରଣ ପ୍ରଶ୍ନୋତ୍ତର (FAQ)",
      title: "ଅଫଲାଇନ୍ ଓ କ୍ଲାଉଡ୍ ସୁବିଧା ବିଷୟରେ ସ୍ପଷ୍ଟ ଉତ୍ତର",
      subtitle: "ଫୋନରେ ବିନା ଇଣ୍ଟରନେଟରେ କ’ଣ କାମ କରେ ଏବଂ କ’ଣ ଇଣ୍ଟରନେଟ୍ ଉପରେ ନିର୍ଭର କରେ ତାହା ଜାଣନ୍ତୁ।",
      items: [
        {
          q: "ଜନକବଚ କ’ଣ?",
          a: "ଜନକବଚ ଓଡ଼ିଶା ପାଇଁ ପ୍ରସ୍ତୁତ ଏକ ସ୍ୱତନ୍ତ୍ର ଅଫଲାଇନ୍-ପ୍ରାଥମିକ ବିପର୍ଯ୍ୟୟ ପରିଚାଳନା ଓ ନାଗରିକ ସହାୟତା ଗବେଷଣା ପ୍ରୋଟୋଟାଇପ୍।",
          scope: "General",
        },
        {
          q: "ଜନକବଚ ବିନା ଇଣ୍ଟରନେଟରେ କାମ କରେ କି?",
          a: "ହଁ। ସମସ୍ତ ୧୧ଟି ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ, ପୂର୍ବରୁ କ୍ୟାଶ୍ ହୋଇଥିବା ଆଶ୍ରୟସ୍ଥଳୀ ତାଲିକା ଏବଂ ସ୍ଥାନୀୟ ଘଟଣା ରିପୋର୍ଟ ରେକର୍ଡିଂ ବିନା ଇଣ୍ଟରନେଟରେ କାମ କରେ।",
          scope: "Offline",
        },
        {
          q: "ମୁଁ କିପରି ବିପର୍ଯ୍ୟୟ ଚେତାବନୀ ପାଇବି?",
          a: "ଆପରେ ନିଜ ଜିଲ୍ଲା ସବସ୍କ୍ରାଇବ୍ କରନ୍ତୁ ଏବଂ ନୋଟିଫିକେସନ୍ ଅନୁମତି ଦିଅନ୍ତୁ। Pilot Lead ଚେତାବନୀ ପ୍ରକାଶ କଲେ ଇଣ୍ଟରନେଟ୍ ଥିବା ସମୟରେ FCM ମାଧ୍ୟମରେ ପହଞ୍ଚିବ।",
          scope: "Cloud",
        },
        {
          q: "ମୁଁ ଏକାଧିକ ଜିଲ୍ଲା ସବସ୍କ୍ରାଇବ୍ କରିପାରିବି କି?",
          a: "ହଁ, ଆପଣ ଗୋଟିଏ ବା ଏକାଧିକ ଜିଲ୍ଲା (ଯଥା ଘର ଓ କର୍ମସ୍ଥଳୀ) କିମ୍ବା ଓଡ଼ିଶାର ୩୦ଟି ଜିଲ୍ଲା ପାଇଁ ସବସ୍କ୍ରାଇବ୍ କରିପାରିବେ।",
          scope: "Cloud",
        },
        {
          q: "ନୋଟିଫିକେସନ୍ ଅନୁମତି କାହିଁକି ଦେବା ଉଚିତ?",
          a: "ଆଣ୍ଡ୍ରଏଡ୍ ଫୋନରେ ଶ୍ରାବ୍ୟ ବିପର୍ଯ୍ୟୟ ଚେତାବନୀ ତୁରନ୍ତ ଦେଖାଇବା ପାଇଁ ନୋଟିଫିକେସନ୍ ଅନୁମତି ଆବଶ୍ୟକ।",
          scope: "Cloud",
        },
        {
          q: "ଫୋନ୍ ସ୍କ୍ରିନ୍ ଲକ୍ ଥିଲେ ଚେତାବନୀ ଆସିବ କି?",
          a: "ହଁ, ଇଣ୍ଟରନେଟ୍ ଓ ନୋଟିଫିକେସନ୍ ଅନୁମତି ଥିଲେ ସ୍କ୍ରିନ୍ ଲକ୍ ଅବସ୍ଥାରେ ମଧ୍ୟ ଚେତାବନୀ ଆସିପାରିବ। କିନ୍ତୁ ସମସ୍ତ ଫୋନରେ ପହଞ୍ଚିବାର ଗ୍ୟାରେଣ୍ଟି ନାହିଁ।",
          scope: "Cloud",
        },
        {
          q: "ଫୋନ୍ ସୁଇଚ୍ ଅଫ୍ ଥିଲେ ଚେତାବନୀ ଆସିବ କି?",
          a: "ନା। ବନ୍ଦ ଥିବା ଫୋନକୁ କୌଣସି ନୋଟିଫିକେସନ୍ ଆସିପାରିବ ନାହିଁ। ଜରୁରୀ ସ୍ଥିତିରେ ୧୧୨ ଡାଏଲ୍ କରନ୍ତୁ।",
          scope: "Offline",
        },
        {
          q: "ଅଫଲାଇନରେ କେଉଁ ସୁରକ୍ଷା ନିର୍ଦ୍ଦେଶାବଳୀ ଉପଲବ୍ଧ?",
          a: "ବାତ୍ୟା, ବନ୍ୟା, ବଜ୍ରପାତ, ଅଂଶୁଘାତ, ଭୂମିକମ୍ପ, ଅଗ୍ନି ସୁରକ୍ଷା, ସୁନାମି, ଜରୁରୀ ପ୍ରସ୍ତୁତି, ଜଳ ସୁରକ୍ଷା, ସାପ କାମୁଡ଼ା ପ୍ରାଥମିକ ଚିକିତ୍ସା ଓ ପାରିବାରିକ ପ୍ରସ୍ତୁତି (ମୋଟ ୧୧ଟି)।",
          scope: "Offline",
        },
        {
          q: "ଜନକବଚ ଓଡ଼ିଆ ଭାଷା ସମର୍ଥନ କରେ କି?",
          a: "ହଁ, ଆପ୍ ଏବଂ ୱେବସାଇଟ୍ ଉଭୟ ଓଡ଼ିଆ (ଓଡ଼ିଆ ଲିପି) ଏବଂ ଇଂରାଜୀରେ ଉପଲବ୍ଧ।",
          scope: "General",
        },
        {
          q: "ଜନକବଚ କ’ଣ ଏକ ସରକାରୀ ଆପ୍?",
          a: "ନା। ଏହା ଓଡ଼ିଶା AI ହାକାଥନ୍ ପାଇଁ ପ୍ରସ୍ତୁତ ଏକ ସ୍ୱତନ୍ତ୍ର ଗବେଷଣା ପ୍ରୋଟୋଟାଇପ୍। ପ୍ରକୃତ ଜରୁରୀ ସ୍ଥିତିରେ ୧୧୨ ଡାଏଲ୍ କରନ୍ତୁ।",
          scope: "General",
        },
        {
          q: "ଜନକବଚ ସମ୍ପୂର୍ଣ୍ଣ ମାଗଣା କି?",
          a: "ହଁ, ଏହା ସମ୍ପୂର୍ଣ୍ଣ ମାଗଣା (₹0) ଏବଂ ବିଜ୍ଞାପନ-ମୁକ୍ତ।",
          scope: "General",
        },
        {
          q: "ପୁରୁଣା ଜନକବଚ ଆପ୍ କିପରି ଅପଡେଟ୍ କରିବେ?",
          a: "ସମାନ RSA 4096-bit ସ୍ୱାକ୍ଷରିତ ନୂତନ APK (ଉପଲବ୍ଧ ହେଲେ) ପୁରୁଣା ଆପ୍ ଉପରେ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ; ପୂର୍ବ ନୋଟିଫିକେସନ୍ ପଞ୍ଜୀକରଣ ସୁରକ୍ଷିତ ରହିବ।",
          scope: "General",
        },
      ],
    },
  },
};
