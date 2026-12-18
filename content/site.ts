/**
 * ──────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the only file you need to edit.
 *  Every word, photo, number and link on the website comes from here.
 *  Text fields have an English (en) and Tamil (ta) version.
 *  Put *one word* between asterisks in a heading to make it the red
 *  italic accent word, e.g. "A place to find *hope*".
 *
 *  Phone numbers, e-mails, UPI ID, bank details, addresses and people's
 *  names below are PLACEHOLDERS — replace them with your own.
 *  Tamil text is a first draft — please have a Tamil speaker review it.
 * ──────────────────────────────────────────────────────────────────
 */

export type L = { en: string; ta: string };

export type IconName =
  | "church" | "baby" | "heart" | "book" | "music" | "phone" | "users"
  | "handshake" | "globe" | "clock" | "languages" | "mapPin" | "sparkles"
  | "flame" | "cross" | "calendar";

export type GalleryTag = "worship" | "youth" | "kids" | "outreach";

/** 0 = Sunday … 6 = Saturday. "daily" = every day. Times are 24-hour, church local time. */
export type Day = 0 | 1 | 2 | 3 | 4 | 5 | 6 | "daily";

export const site = {
  // ── Identity ─────────────────────────────────────────────────────
  name: { en: "Warning Trumpet Ministry", ta: "வார்னிங் ட்ரம்பெட் மினிஸ்ட்ரி" } as L,
  shortName: { en: "Warning Trumpet", ta: "வார்னிங் ட்ரம்பெட்" } as L,
  tagline: { en: "English & Tamil Worship", ta: "ஆங்கிலம் & தமிழ் ஆராதனை" } as L,
  url: "https://vignesh18-code.github.io/warning-trumpet-ministry", // ← your live domain (SEO, sitemap, Open Graph)
  timeZone: "Asia/Kolkata",
  seo: {
    title: "Warning Trumpet Ministry | English & Tamil Worship",
    description:
      "A warm, family-friendly church with English & Tamil worship. Join us this Sunday for heartfelt worship, a hopeful message and genuine fellowship.",
    keywords: ["church", "Tamil church", "English worship", "Tamil worship", "Sunday service", "Warning Trumpet Ministry"],
  },

  // ── Contact (placeholders) ───────────────────────────────────────
  contact: {
    phone: "+91 XXXXX XXXXX",
    phoneHref: "+910000000000", // digits used by tel: links
    whatsapp: "910000000000", // country code + number, digits only
    email: "hello@yourchurch.example",
    instagram: "https://instagram.com/yourchurch",
    instagramHandle: "@yourchurch",
    youtube: "https://youtube.com/@yourchurch", // "Watch Online" button
    city: "Your City",
    region: "Tamil Nadu",
    country: "IN",
  },

  // ── Images (files live in /public/images) ────────────────────────
  images: {
    logo: "/images/logo.png",
    hero: "/images/hero.jpg",
    pastor: "/images/pastor.jpg",
    qr: "/images/upi-qr.png",
    og: "/images/og.jpg",
  },

  // ── Service schedule (drives the countdown, "Today" badge & SEO) ─
  mainService: { day: 0 as Day, start: "09:00", end: "11:00" },

  // ── Shared UI words ──────────────────────────────────────────────
  ui: {
    planVisit: { en: "Plan a Visit", ta: "வருகை திட்டமிடுக" },
    planYourVisit: { en: "Plan Your Visit", ta: "உங்கள் வருகையைத் திட்டமிடுங்கள்" },
    watchOnline: { en: "Watch Online", ta: "ஆன்லைனில் பாருங்கள்" },
    nextService: { en: "Next service in", ta: "அடுத்த ஆராதனை" },
    liveNow: { en: "Service is on now — join us", ta: "ஆராதனை நடைபெறுகிறது — வாருங்கள்" },
    today: { en: "Today", ta: "இன்று" },
    next: { en: "Next", ta: "அடுத்து" },
    menu: { en: "Menu", ta: "மெனு" },
    close: { en: "Close", ta: "மூடு" },
    whatsapp: { en: "WhatsApp", ta: "வாட்ஸ்அப்" },
    chatWhatsapp: { en: "Chat on WhatsApp", ta: "வாட்ஸ்அப்பில் பேசுங்கள்" },
    followInstagram: { en: "Follow on Instagram", ta: "இன்ஸ்டாகிராமில் பின்தொடருங்கள்" },
    directions: { en: "Get Directions", ta: "வழி காட்டு" },
    call: { en: "Call", ta: "அழைக்க" },
    copy: { en: "Copy", ta: "நகலெடு" },
    copied: { en: "Copied!", ta: "நகலெடுக்கப்பட்டது!" },
    addToCalendar: { en: "Add to Google Calendar", ta: "Google காலெண்டரில் சேர்" },
    scroll: { en: "Scroll", ta: "கீழே" },
    all: { en: "All", ta: "அனைத்தும்" },
    skip: { en: "Skip to content", ta: "உள்ளடக்கத்திற்குச் செல்ல" },
    language: { en: "தமிழ்", ta: "English" }, // label of the button that switches TO the other language
    themeLight: { en: "Switch to light mode", ta: "ஒளி பயன்முறை" },
    themeDark: { en: "Switch to dark mode", ta: "இருள் பயன்முறை" },
    daysShort: { en: "d", ta: "நா" },
    hoursShort: { en: "h", ta: "ம" },
    minutesShort: { en: "m", ta: "நி" },
    weekdays: {
      en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      ta: ["ஞாயிறு", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"],
    },
    daily: { en: "Daily", ta: "தினமும்" },
  },

  // ── Navigation ───────────────────────────────────────────────────
  nav: [
    { href: "#home", label: { en: "Home", ta: "முகப்பு" } },
    { href: "#about", label: { en: "About", ta: "எங்களைப் பற்றி" } },
    { href: "#ministries", label: { en: "Ministries", ta: "ஊழியங்கள்" } },
    { href: "#events", label: { en: "Events", ta: "நிகழ்வுகள்" } },
    { href: "#gallery", label: { en: "Gallery", ta: "படங்கள்" } },
    { href: "#branches", label: { en: "Branches", ta: "கிளைகள்" } },
    { href: "#offering", label: { en: "Give", ta: "காணிக்கை" } },
    { href: "#contact", label: { en: "Contact", ta: "தொடர்பு" } },
  ],

  // ── Hero ─────────────────────────────────────────────────────────
  hero: {
    eyebrow: { en: "Welcome home", ta: "உங்களை அன்புடன் வரவேற்கிறோம்" },
    headline: { en: "A place to find *hope*", ta: "*நம்பிக்கை* கண்டடையும் இடம்" },
    welcome: {
      en: "Warm worship, a hopeful word and a family to belong to — in English and Tamil, every Sunday.",
      ta: "இனிய ஆராதனை, நம்பிக்கையூட்டும் வார்த்தை, ஒரு அன்பான குடும்பம் — ஒவ்வொரு ஞாயிறும் ஆங்கிலத்திலும் தமிழிலும்.",
    },
    imageAlt: "Congregation worshipping together on a Sunday morning",
    strip: [
      { icon: "clock" as IconName, label: { en: "Service Time", ta: "ஆராதனை நேரம்" }, value: { en: "Sunday · 9:00 – 11:00 AM", ta: "ஞாயிறு · காலை 9:00 – 11:00" } },
      { icon: "languages" as IconName, label: { en: "Languages", ta: "மொழிகள்" }, value: { en: "English & Tamil", ta: "ஆங்கிலம் & தமிழ்" } },
      { icon: "mapPin" as IconName, label: { en: "Locations", ta: "இடங்கள்" }, value: { en: "Branch One · Branch Two", ta: "கிளை ஒன்று · கிளை இரண்டு" } },
    ],
  },

  // ── 01 About ─────────────────────────────────────────────────────
  about: {
    number: "01",
    label: { en: "About", ta: "எங்களைப் பற்றி" },
    title: { en: "About *us*", ta: "எங்களைப் *பற்றி*" },
    intro: {
      en: "We are a growing family of believers. We love God, love people and want every visitor to feel at home from the first hello.",
      ta: "நாங்கள் வளர்ந்து வரும் விசுவாசிகளின் குடும்பம். தேவனை நேசிக்கிறோம், மக்களை நேசிக்கிறோம். முதல் வணக்கத்திலிருந்தே ஒவ்வொருவரும் வீட்டில் இருப்பது போல உணர வேண்டும்.",
    },
    stats: [
      { value: 10, suffix: "+", label: { en: "Years of ministry", ta: "ஊழிய ஆண்டுகள்" } },
      { value: 500, suffix: "+", label: { en: "Church family", ta: "சபை குடும்பம்" } },
      { value: 2, suffix: "", label: { en: "Branches", ta: "கிளைகள்" } },
    ],
    cards: [
      {
        icon: "sparkles" as IconName,
        title: { en: "Our Vision", ta: "எங்கள் தரிசனம்" },
        text: {
          en: "To be a beacon of hope in our city — reaching the unreached with the love of Jesus and building a united family that grows in faith, love and the Word.",
          ta: "எங்கள் நகரத்தில் நம்பிக்கையின் ஒளியாக இருப்பது — இயேசுவின் அன்பால் எட்டப்படாதவர்களை எட்டி, விசுவாசத்திலும் அன்பிலும் வசனத்திலும் வளரும் ஒன்றுபட்ட குடும்பத்தைக் கட்டுவது.",
        },
      },
      {
        icon: "flame" as IconName,
        title: { en: "Our Mission", ta: "எங்கள் நோக்கம்" },
        text: {
          en: "To share the Gospel of Jesus Christ, help every believer grow, and serve our community with compassion and excellence.",
          ta: "இயேசு கிறிஸ்துவின் நற்செய்தியைப் பகிர்வது, ஒவ்வொரு விசுவாசியும் வளர உதவுவது, இரக்கத்துடனும் சிறப்புடனும் சமூகத்திற்கு ஊழியம் செய்வது.",
        },
      },
      {
        icon: "heart" as IconName,
        title: { en: "Your first Sunday", ta: "உங்கள் முதல் ஞாயிறு" },
        text: {
          en: "Come as you are. Worship lasts about two hours, kids have their own class, and someone will greet you at the door with a smile.",
          ta: "நீங்கள் இருப்பது போலவே வாருங்கள். ஆராதனை சுமார் இரண்டு மணி நேரம். குழந்தைகளுக்குத் தனி வகுப்பு உண்டு. வாசலில் ஒருவர் புன்னகையுடன் வரவேற்பார்.",
        },
      },
    ],
    pastor: {
      label: { en: "Senior Pastor", ta: "மூத்த போதகர்" },
      name: { en: "Pastor Full Name", ta: "போதகர் முழுப் பெயர்" },
      role: { en: "Founder & Senior Pastor", ta: "நிறுவனர் & மூத்த போதகர்" },
      quote: {
        en: "Hope is not a feeling. It is a Person — and His name is Jesus.",
        ta: "நம்பிக்கை ஒரு உணர்வு அல்ல. அது ஒரு நபர் — அவர் பெயர் இயேசு.",
      },
      bio: [
        {
          en: "Placeholder biography. Share how your pastor came to faith, the calling God placed on their life, and the heart they carry for this city.",
          ta: "மாதிரி வாழ்க்கைக் குறிப்பு. உங்கள் போதகர் விசுவாசத்திற்கு வந்த விதம், தேவன் கொடுத்த அழைப்பு, இந்த நகரத்தின் மீதுள்ள பாரம் ஆகியவற்றைப் பகிருங்கள்.",
        },
        {
          en: "Add a second short paragraph about the ministries they lead and an invitation to visitors to come and meet the family.",
          ta: "அவர் நடத்தும் ஊழியங்களைப் பற்றியும், குடும்பத்தைச் சந்திக்க வருமாறு அழைப்பும் கொண்ட இரண்டாவது சிறு பத்தியைச் சேர்க்கவும்.",
        },
      ],
      photoAlt: "Portrait of the senior pastor",
    },
    leadersTitle: { en: "Pastor & *Leaders*", ta: "போதகர் & *தலைவர்கள்*" },
    leadersSubtitle: { en: "Pillars of the church", ta: "சபையின் தூண்கள்" },
    leaders: [
      { name: { en: "Leader Name", ta: "தலைவர் பெயர்" }, role: { en: "Associate Pastor", ta: "இணை போதகர்" }, photo: "/images/leader-1.jpg" },
      { name: { en: "Leader Name", ta: "தலைவர் பெயர்" }, role: { en: "Worship Leader", ta: "ஆராதனைத் தலைவர்" }, photo: "/images/leader-2.jpg" },
      { name: { en: "Leader Name", ta: "தலைவர் பெயர்" }, role: { en: "Youth Pastor", ta: "வாலிபர் போதகர்" }, photo: "/images/leader-3.jpg" },
      { name: { en: "Leader Name", ta: "தலைவர் பெயர்" }, role: { en: "Kids Ministry", ta: "சிறுவர் ஊழியம்" }, photo: "/images/leader-4.jpg" },
      { name: { en: "Leader Name", ta: "தலைவர் பெயர்" }, role: { en: "Women's Ministry", ta: "பெண்கள் ஊழியம்" }, photo: "/images/leader-5.jpg" },
      { name: { en: "Leader Name", ta: "தலைவர் பெயர்" }, role: { en: "Outreach", ta: "சமூக ஊழியம்" }, photo: "/images/leader-6.jpg" },
    ],
    valuesTitle: { en: "10 Core *Values*", ta: "10 அடிப்படை *மதிப்புகள்*" },
    values: [
      { title: { en: "Loving Relationships", ta: "அன்பான உறவுகள்" }, text: { en: "Genuine, practical love — generous in encouragement, forgiveness and care.", ta: "உண்மையான, நடைமுறை அன்பு — ஊக்கத்திலும் மன்னிப்பிலும் அக்கறையிலும் தாராளம்." } },
      { title: { en: "Strong Families", ta: "உறுதியான குடும்பங்கள்" }, text: { en: "Households of faith — strong marriages and joyful homes.", ta: "விசுவாசக் குடும்பங்கள் — உறுதியான திருமணங்கள், மகிழ்ச்சியான வீடுகள்." } },
      { title: { en: "Care Groups", ta: "அக்கறைக் குழுக்கள்" }, text: { en: "Big enough to impact, small enough to care.", ta: "தாக்கம் ஏற்படுத்தும் அளவுக்குப் பெரியது, அக்கறை காட்டும் அளவுக்குச் சிறியது." } },
      { title: { en: "Serving the Needy", ta: "ஏழைகளுக்கு ஊழியம்" }, text: { en: "Living simply so that others may simply live.", ta: "மற்றவர்கள் வாழ, நாங்கள் எளிமையாக வாழ்கிறோம்." } },
      { title: { en: "Everyday Witness", ta: "அன்றாட சாட்சி" }, text: { en: "Sharing Jesus in our words and in our deeds.", ta: "வார்த்தையிலும் செயலிலும் இயேசுவைப் பகிர்வது." } },
      { title: { en: "Passion for God", ta: "தேவன் மீது வாஞ்சை" }, text: { en: "Living our faith with joy and contagious enthusiasm.", ta: "மகிழ்ச்சியுடனும் உற்சாகத்துடனும் விசுவாசத்தில் வாழ்வது." } },
      { title: { en: "Inspiring Worship", ta: "உயிருள்ள ஆராதனை" }, text: { en: "Free, heartfelt praise filled with God's presence.", ta: "தேவ பிரசன்னம் நிறைந்த, மனதார்ந்த துதி." } },
      { title: { en: "Prayer", ta: "ஜெபம்" }, text: { en: "Unless the Lord builds the house, we labour in vain.", ta: "கர்த்தர் வீட்டைக் கட்டாவிட்டால், கட்டுகிறவர்களின் பிரயாசம் விருதா." } },
      { title: { en: "Word-Driven", ta: "வசனத்தால் நடத்தப்படுதல்" }, text: { en: "Growing steadily through strong preaching and teaching.", ta: "உறுதியான பிரசங்கம் மற்றும் போதனை மூலம் நிலையாக வளர்வது." } },
      { title: { en: "Raising Leaders", ta: "தலைவர்களை உருவாக்குதல்" }, text: { en: "Mentoring every person to reach their full potential in Christ.", ta: "ஒவ்வொருவரும் கிறிஸ்துவில் முழுத் திறனை அடைய வழிகாட்டுவது." } },
    ],
  },

  // ── 02 Ministries ────────────────────────────────────────────────
  ministries: {
    number: "02",
    label: { en: "Ministries", ta: "ஊழியங்கள்" },
    title: { en: "Find your *place*", ta: "உங்கள் *இடத்தை* கண்டடையுங்கள்" },
    intro: { en: "There is something for every age, every week.", ta: "ஒவ்வொரு வயதினருக்கும், ஒவ்வொரு வாரமும் ஏதோ ஒன்று உண்டு." },
    weeklyTitle: { en: "Weekly Services", ta: "வாராந்திர ஆராதனைகள்" },
    weekly: [
      { day: 0 as Day, start: "09:00", end: "11:00", icon: "church" as IconName, title: { en: "Sunday Service", ta: "ஞாயிறு ஆராதனை" }, text: { en: "English & Tamil worship and the Word", ta: "ஆங்கிலம் & தமிழ் ஆராதனையும் வசனமும்" } },
      { day: 0 as Day, start: "10:00", end: "11:00", icon: "baby" as IconName, title: { en: "Kids Worship & Sunday School", ta: "சிறுவர் ஆராதனை & ஞாயிறு பள்ளி" }, text: { en: "Fun, faith-filled classes for children", ta: "குழந்தைகளுக்கான மகிழ்ச்சியான வகுப்புகள்" } },
      { day: 2 as Day, start: "11:00", end: "12:00", icon: "heart" as IconName, title: { en: "Women's Online Prayer", ta: "பெண்கள் ஆன்லைன் ஜெபம்" }, text: { en: "Praying together, wherever you are", ta: "எங்கிருந்தாலும் ஒன்றாக ஜெபிப்போம்" } },
      { day: 3 as Day, start: "19:00", end: "20:30", icon: "book" as IconName, title: { en: "Bible Study", ta: "வேதாகமப் படிப்பு" }, text: { en: "Questions, insights and prayer", ta: "கேள்விகள், புரிதல்கள், ஜெபம்" } },
      { day: 5 as Day, start: "19:00", end: "21:00", icon: "music" as IconName, title: { en: "Choir Practice", ta: "பாடகர் குழு பயிற்சி" }, text: { en: "Use your musical gifts for God", ta: "உங்கள் இசைத் திறனை தேவனுக்காக" } },
      { day: "daily" as Day, start: "11:00", end: "16:00", icon: "phone" as IconName, title: { en: "Family Counselling", ta: "குடும்ப ஆலோசனை" }, text: { en: "By appointment", ta: "முன்பதிவின் பேரில்" } },
    ],
    ourTitle: { en: "Our *Ministries*", ta: "எங்கள் *ஊழியங்கள்*" },
    list: [
      { title: { en: "Bible Study", ta: "வேதாகமப் படிப்பு" }, text: { en: "Dig deeper into the Word together.", ta: "ஒன்றாக வசனத்தில் ஆழமாகச் செல்வோம்." }, image: "/images/ministry-bible-study.jpg", alt: "Small group studying the Bible together" },
      { title: { en: "Youth Ministry", ta: "வாலிபர் ஊழியம்" }, text: { en: "Faith, friendship and purpose for the next generation.", ta: "அடுத்த தலைமுறைக்கு விசுவாசம், நட்பு, நோக்கம்." }, image: "/images/ministry-youth.jpg", alt: "Youth group gathered together" },
      { title: { en: "Kids & Sunday School", ta: "சிறுவர் & ஞாயிறு பள்ளி" }, text: { en: "Safe, joyful classes for little ones.", ta: "சிறியவர்களுக்குப் பாதுகாப்பான, மகிழ்ச்சியான வகுப்புகள்." }, image: "/images/ministry-kids.jpg", alt: "Children in a Sunday school class" },
      { title: { en: "Couples Fellowship", ta: "தம்பதியர் ஐக்கியம்" }, text: { en: "Building marriages on Christ.", ta: "கிறிஸ்துவின் மேல் திருமணங்களைக் கட்டுதல்." }, image: "/images/ministry-couples.jpg", alt: "Couples at a fellowship evening" },
      { title: { en: "Choir & Worship", ta: "பாடகர் குழு & ஆராதனை" }, text: { en: "Leading the church in song.", ta: "பாடலில் சபையை நடத்துதல்." }, image: "/images/ministry-choir.jpg", alt: "Choir and worship team singing" },
      { title: { en: "Community Outreach", ta: "சமூக ஊழியம்" }, text: { en: "Serving our city with love.", ta: "அன்புடன் நகரத்திற்கு ஊழியம்." }, image: "/images/ministry-outreach.jpg", alt: "Volunteers serving in the community" },
    ],
  },

  // ── Verse marquee (between sections) ─────────────────────────────
  verse: {
    text: { en: "The Lord is my shepherd; I shall not want", ta: "கர்த்தர் என் மேய்ப்பராயிருக்கிறார்; நான் தாழ்ச்சியடையேன்" },
    ref: { en: "Psalm 23:1", ta: "சங்கீதம் 23:1" },
  },

  // ── 03 Events ────────────────────────────────────────────────────
  events: {
    number: "03",
    label: { en: "Events", ta: "நிகழ்வுகள்" },
    title: { en: "Monthly *gatherings*", ta: "மாதாந்திர *கூடுகைகள்*" },
    intro: { en: "Special moments to grow in faith and fellowship.", ta: "விசுவாசத்திலும் ஐக்கியத்திலும் வளர சிறப்புத் தருணங்கள்." },
    list: [
      // nth = which week of the month (1–4), day = weekday (0 = Sunday)
      { nth: 1, day: 0, start: "09:00", end: "11:00", title: { en: "Holy Communion", ta: "திருவிருந்து" }, when: { en: "1st Sunday", ta: "1வது ஞாயிறு" }, text: { en: "Remembering His sacrifice at the Lord's table.", ta: "கர்த்தருடைய பந்தியில் அவர் தியாகத்தை நினைவுகூருதல்." }, image: "/images/event-communion.jpg", alt: "Communion bread and cup" },
      { nth: 2, day: 0, start: "16:00", end: "18:00", title: { en: "Youth Meeting", ta: "வாலிபர் கூடுகை" }, when: { en: "2nd Sunday", ta: "2வது ஞாயிறு" }, text: { en: "A lively evening for young people to connect and grow.", ta: "வாலிபர்கள் இணைந்து வளர ஒரு உற்சாகமான மாலை." }, image: "/images/event-youth.jpg", alt: "Young people at a youth meeting" },
      { nth: 3, day: 0, start: "18:00", end: "20:00", title: { en: "Couples Fellowship", ta: "தம்பதியர் ஐக்கியம்" }, when: { en: "3rd Sunday", ta: "3வது ஞாயிறு" }, text: { en: "An evening for married couples to grow closer in Christ.", ta: "தம்பதியர் கிறிஸ்துவில் நெருங்க ஒரு மாலை." }, image: "/images/event-couples.jpg", alt: "Couples gathered at a fellowship evening" },
    ],
  },

  // ── 04 Gallery ───────────────────────────────────────────────────
  gallery: {
    number: "04",
    label: { en: "Gallery", ta: "படங்கள்" },
    title: { en: "Moments of *grace*", ta: "கிருபையின் *தருணங்கள்*" },
    filters: [
      { id: "worship" as GalleryTag, label: { en: "Worship", ta: "ஆராதனை" } },
      { id: "youth" as GalleryTag, label: { en: "Youth", ta: "வாலிபர்" } },
      { id: "kids" as GalleryTag, label: { en: "Kids", ta: "சிறுவர்" } },
      { id: "outreach" as GalleryTag, label: { en: "Outreach", ta: "சமூக ஊழியம்" } },
    ],
    // width/height = the photo's real pixel size (keeps the masonry layout stable)
    images: [
      { src: "/images/g1.jpg", width: 1200, height: 1500, tag: "worship" as GalleryTag, alt: "Church family photo after Sunday service" },
      { src: "/images/g2.jpg", width: 1200, height: 800, tag: "worship" as GalleryTag, alt: "Worship leader singing on stage" },
      { src: "/images/g3.jpg", width: 1200, height: 1200, tag: "youth" as GalleryTag, alt: "Youth group playing games" },
      { src: "/images/g4.jpg", width: 1200, height: 1600, tag: "kids" as GalleryTag, alt: "Children performing at a Christmas program" },
      { src: "/images/g5.jpg", width: 1200, height: 800, tag: "outreach" as GalleryTag, alt: "Volunteers handing out food" },
      { src: "/images/g6.jpg", width: 1200, height: 1500, tag: "worship" as GalleryTag, alt: "Congregation raising hands in worship" },
      { src: "/images/g7.jpg", width: 1200, height: 900, tag: "youth" as GalleryTag, alt: "Youth worship night" },
      { src: "/images/g8.jpg", width: 1200, height: 1200, tag: "kids" as GalleryTag, alt: "Sunday school craft time" },
      { src: "/images/g9.jpg", width: 1200, height: 1500, tag: "outreach" as GalleryTag, alt: "Community medical camp" },
      { src: "/images/g10.jpg", width: 1200, height: 800, tag: "worship" as GalleryTag, alt: "Pastor preaching from the pulpit" },
    ],
  },

  // ── 05 Branches ──────────────────────────────────────────────────
  branches: {
    number: "05",
    label: { en: "Branches", ta: "கிளைகள்" },
    title: { en: "Come and *visit*", ta: "வந்து *சந்தியுங்கள்*" },
    intro: { en: "Two homes, one family. Pick the one closest to you.", ta: "இரண்டு இடங்கள், ஒரே குடும்பம். உங்களுக்கு அருகிலுள்ளதைத் தேர்ந்தெடுங்கள்." },
    list: [
      {
        name: { en: "Branch One", ta: "கிளை ஒன்று" },
        address: { en: "Door No., Street Name, Area, City – PIN", ta: "கதவு எண், தெரு பெயர், பகுதி, நகரம் – அஞ்சல் குறியீடு" },
        serviceTime: { en: "Sunday · 9:00 – 11:00 AM", ta: "ஞாயிறு · காலை 9:00 – 11:00" },
        phone: "+91 XXXXX XXXXX",
        phoneHref: "+910000000000",
        mapsUrl: "https://maps.google.com/?q=Your+Church+Branch+One",
        // Google Maps → Share → Embed a map → copy only the src="…" URL here
        mapsEmbed: "",
      },
      {
        name: { en: "Branch Two", ta: "கிளை இரண்டு" },
        address: { en: "Door No., Street Name, Area, City – PIN", ta: "கதவு எண், தெரு பெயர், பகுதி, நகரம் – அஞ்சல் குறியீடு" },
        serviceTime: { en: "Sunday · 9:00 – 11:00 AM", ta: "ஞாயிறு · காலை 9:00 – 11:00" },
        phone: "+91 XXXXX XXXXX",
        phoneHref: "+910000000000",
        mapsUrl: "https://maps.google.com/?q=Your+Church+Branch+Two",
        mapsEmbed: "",
      },
    ],
  },

  // ── 06 Offering ──────────────────────────────────────────────────
  offering: {
    number: "06",
    label: { en: "Give", ta: "காணிக்கை" },
    title: { en: "Give with a *cheerful* heart", ta: "*உற்சாகமான* இருதயத்துடன் கொடுங்கள்" },
    verse: {
      en: "“Each of you should give what you have decided in your heart to give… for God loves a cheerful giver.”",
      ta: "“அவனவன் விசனமாயுமல்ல, கட்டாயமாயுமல்ல, தன் மனதில் நியமித்தபடியே கொடுக்கக்கடவன்; உற்சாகமாய்க் கொடுக்கிறவனிடத்தில் தேவன் பிரியமாயிருக்கிறார்.”",
    },
    verseRef: { en: "2 Corinthians 9:7", ta: "2 கொரிந்தியர் 9:7" },
    why: [
      { en: "Reach the unreached with the Gospel", ta: "எட்டப்படாதவர்களுக்கு நற்செய்தி" },
      { en: "Care for families and the poor", ta: "குடும்பங்களுக்கும் ஏழைகளுக்கும் அக்கறை" },
      { en: "Raise the next generation in faith", ta: "அடுத்த தலைமுறையை விசுவாசத்தில் வளர்த்தல்" },
    ],
    qrTitle: { en: "Scan to give", ta: "ஸ்கேன் செய்து கொடுங்கள்" },
    qrText: { en: "Works with any UPI app", ta: "எந்த UPI செயலியிலும் வேலை செய்யும்" },
    payUpi: { en: "Pay with UPI", ta: "UPI மூலம் செலுத்து" },
    upiId: "yourchurch@upi", // placeholder
    upiName: "Warning Trumpet Ministry",
    bankTitle: { en: "Bank transfer", ta: "வங்கி பரிமாற்றம்" },
    bank: [
      { label: { en: "Account Name", ta: "கணக்கு பெயர்" }, value: "WARNING TRUMPET MINISTRY" },
      { label: { en: "Bank", ta: "வங்கி" }, value: "Your Bank Name" },
      { label: { en: "Account No.", ta: "கணக்கு எண்" }, value: "000000000000" },
      { label: { en: "IFSC", ta: "IFSC" }, value: "XXXX0000000" },
      { label: { en: "SWIFT", ta: "SWIFT" }, value: "XXXXXXXXXXX" },
    ],
    note: { en: "Please add your name so we can thank you.", ta: "நன்றி தெரிவிக்க உங்கள் பெயரைச் சேர்க்கவும்." },
  },

  // ── 07 Contact ───────────────────────────────────────────────────
  contactSection: {
    number: "07",
    label: { en: "Contact", ta: "தொடர்பு" },
    title: { en: "We'd love to *hear* from you", ta: "உங்களிடமிருந்து *கேட்க* விரும்புகிறோம்" },
    intro: { en: "Questions, prayer requests or just hello — we reply on WhatsApp.", ta: "கேள்விகள், ஜெப விண்ணப்பங்கள் அல்லது ஒரு வணக்கம் — வாட்ஸ்அப்பில் பதில் தருவோம்." },
    phoneLabel: { en: "Phone", ta: "தொலைபேசி" },
    emailLabel: { en: "Email", ta: "மின்னஞ்சல்" },
    hoursLabel: { en: "Office hours", ta: "அலுவலக நேரம்" },
    hours: { en: "Mon – Fri · 9 AM – 5 PM", ta: "திங்கள் – வெள்ளி · காலை 9 – மாலை 5" },
    formTitle: { en: "Send a message", ta: "செய்தி அனுப்புங்கள்" },
    fields: {
      name: { en: "Your name", ta: "உங்கள் பெயர்" },
      phone: { en: "Phone (optional)", ta: "தொலைபேசி (விருப்பம்)" },
      message: { en: "Your message", ta: "உங்கள் செய்தி" },
    },
    errors: {
      name: { en: "Please tell us your name.", ta: "உங்கள் பெயரைக் குறிப்பிடவும்." },
      phone: { en: "Please enter a valid phone number.", ta: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்." },
      message: { en: "Please write a short message.", ta: "ஒரு சிறிய செய்தியை எழுதவும்." },
    },
    submit: { en: "Send on WhatsApp", ta: "வாட்ஸ்அப்பில் அனுப்பு" },
    sent: { en: "WhatsApp is open — just tap send.", ta: "வாட்ஸ்அப் திறந்துள்ளது — அனுப்பு அழுத்துங்கள்." },
    greeting: { en: "Hello! I would like to know more about Warning Trumpet Ministry.", ta: "வணக்கம்! வார்னிங் ட்ரம்பெட் மினிஸ்ட்ரி பற்றி மேலும் அறிய விரும்புகிறேன்." },
  },

  // ── 08 Footer ────────────────────────────────────────────────────
  footer: {
    number: "08",
    ctaTitle: { en: "Join us this *Sunday*", ta: "இந்த *ஞாயிறு* எங்களுடன் இணையுங்கள்" },
    ctaText: { en: "Sunday · 9:00 – 11:00 AM · English & Tamil", ta: "ஞாயிறு · காலை 9:00 – 11:00 · ஆங்கிலம் & தமிழ்" },
    about: {
      en: "A family of faith, hope and love — reaching the unreached in our city and beyond.",
      ta: "விசுவாசம், நம்பிக்கை, அன்பின் குடும்பம் — நகரத்திலும் அதற்கு அப்பாலும் எட்டப்படாதவர்களை எட்டுகிறோம்.",
    },
    quickLinks: { en: "Quick links", ta: "விரைவு இணைப்புகள்" },
    serviceTimes: { en: "Service times", ta: "ஆராதனை நேரங்கள்" },
    contactTitle: { en: "Contact", ta: "தொடர்பு" },
    rights: { en: "All rights reserved.", ta: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." },
  },
};

export type Site = typeof site;
