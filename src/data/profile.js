// Everything about the person behind the site.

export const about = {
  name: "Yoga Imam Sumbadri",
  // SAMPLE PHOTO: replace with your own portrait, e.g. "/photo.jpg" (put the
  // file in public).
  photo: "/sample/camera.jpg",
  photoIsSample: true,
  story: [
    "I’m Yoga, a video editor and marketing creative in Indonesia. I like the part most people never see: finding the one moment in a long take that makes someone stop scrolling.",
    "Working in marketing taught me to ask what a video is for before I touch the timeline. Then I cut, animate and polish until it does that job and still feels effortless to watch.",
  ],
  experience: [
    {
      role: "Junior Marketing Creative Officer",
      place: "Gratyo",
      time: "October 2026 to now",
      start: "2026-10",
      end: "", // empty means still there
    },
    {
      role: "Marketing Creative Intern",
      place: "Gratyo",
      time: "April to September 2026",
      start: "2026-04",
      end: "2026-09",
    },
  ],
  tools: ["Premiere Pro", "After Effects", "CapCut", "Photoshop"],
};

// Subtitles that run word by word over the opening video.
export const captions = [
  "Hi, I’m Yoga Imam Sumbadri.",
  "I find the moment that makes someone stop scrolling,",
  "then I cut, animate and polish until it feels effortless.",
];

// Drag-to-compare picture. Use one frame before and after your edit.
export const compare = {
  before: "/sample/seq-4.jpg",
  after: "/sample/seq-4.jpg",
  isSample: true, // shows the same still, flattened, as the raw side
};

export const steps = [
  {
    title: "Tell me the goal",
    text: "Who is it for, where will it be posted, and what should people do after watching? A few lines and your raw files are enough.",
    image: "/sample/notebook.jpg",
  },
  {
    title: "I find the story",
    text: "I go through every take, pick the strongest moments and build the pace around them. You see a first cut before any polish.",
    image: "/sample/longform-1.jpg",
  },
  {
    title: "Polish and deliver",
    text: "Captions, motion, colour and sound come last, then you get the final files in the right size for each platform.",
    image: "/sample/longform-2.jpg",
  },
];

export const contact = {
  whatsapp: "62881082125699", // country code first, no plus sign
  email: "yoga.yoks25@gmail.com",
  instagram: "mr.agoyy__",
  linkedin: "https://www.linkedin.com/in/yoga-imam-sumbadri/",
  // e.g. "/yoga-imam-sumbadri-cv.pdf" (put the file in public). The button is
  // hidden while this is empty.
  cv: "",
};
