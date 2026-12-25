// SAMPLE VIDEOS: every /sample/ file is free stock footage from coverr.co, not
// my work. Replace them all before sharing the site, then delete public/sample.
//
// The four kinds of work. Each one is on the home page and, once it
// has videos, a page of its own at /work/<slug>.
//
// text   : one line shown on the home page
// wide   : true for 16:9 videos, leave out for vertical 9:16
// color  : track colour: coral, violet, green or amber
// videos : leave empty and the panel says "Coming soon". Each video is
//   {
//     title: "Video title",
//     url: "https://youtube.com/shorts/...",  YouTube, Vimeo, a file such as
//                                             "/work/clip.mp4", or any other link
//     image: "/work/clip.jpg",                optional, YouTube has its own
//     note: "Edit, color, sound",             optional
//     chapters: [["0:00", "Opening"]],        optional
//   }
export const work = [
  {
    slug: "talking-head",
    color: "coral",
    title: "Talking head",
    text: "People talking to camera, cut tight so nobody drifts off.",
    videos: [
      {
        title: "Forest interview",
        url: "/sample/talking-1.mp4",
        image: "/sample/talking-1.jpg",
        note: "Sample",
      },
      {
        title: "Coffee shop chat",
        url: "/sample/talking-2.mp4",
        image: "/sample/talking-2.jpg",
        note: "Sample",
      },
      {
        title: "Studio portrait",
        url: "/sample/talking-3.mp4",
        image: "/sample/talking-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "motion-graphics",
    color: "violet",
    title: "Motion graphics",
    text: "Titles, shapes and light that give an idea some rhythm.",
    videos: [
      {
        title: "Projected type",
        url: "/sample/motion-1.mp4",
        image: "/sample/motion-1.jpg",
        note: "Sample",
      },
      {
        title: "Blue glitter",
        url: "/sample/motion-2.mp4",
        image: "/sample/motion-2.jpg",
        note: "Sample",
      },
      {
        title: "Red neon",
        url: "/sample/motion-3.mp4",
        image: "/sample/motion-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "organic-social-content",
    color: "green",
    title: "Organic social content",
    text: "Everyday posts that feel made by a person, not an ad.",
    videos: [
      {
        title: "Festive makeup",
        url: "/sample/organic-1.mp4",
        image: "/sample/organic-1.jpg",
        note: "Sample",
      },
      {
        title: "Polaroid day",
        url: "/sample/organic-2.mp4",
        image: "/sample/organic-2.jpg",
        note: "Sample",
      },
      {
        title: "Market find",
        url: "/sample/organic-3.mp4",
        image: "/sample/organic-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "longform",
    color: "amber",
    title: "Longform",
    text: "Longer stories with a pace that keeps people to the end.",
    wide: true,
    videos: [
      {
        title: "Vlog by the sea",
        url: "/sample/longform-1.mp4",
        image: "/sample/longform-1.jpg",
        note: "Sample",
      },
      {
        title: "Behind the makeup",
        url: "/sample/longform-2.mp4",
        image: "/sample/longform-2.jpg",
        note: "Sample",
      },
      {
        title: "Morning at the coast",
        url: "/sample/longform-3.mp4",
        image: "/sample/longform-3.jpg",
        note: "Sample",
      },
    ],
  },
];

// Wide clips on the timeline at the top of the home page, played in order.
export const sequence = [
  { url: "/sample/seq-5.mp4", image: "/sample/seq-5.jpg", slug: "talking-head", seconds: 4 },
  { url: "/sample/seq-2.mp4", image: "/sample/seq-2.jpg", slug: "motion-graphics", seconds: 4 },
  { url: "/sample/seq-3.mp4", image: "/sample/seq-3.jpg", slug: "organic-social-content", seconds: 4 },
  { url: "/sample/seq-4.mp4", image: "/sample/seq-4.jpg", slug: "longform", seconds: 4 },
  { url: "/sample/seq-1.mp4", image: "/sample/seq-1.jpg", slug: "talking-head", seconds: 4 },
  { url: "/sample/seq-6.mp4", image: "/sample/seq-6.jpg", slug: "longform", seconds: 4 },
];
