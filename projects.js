const projects = [
  {
    category: "editorial",
    width: 40,
    caption: "Graduation Thesis",
    media: ["images/dear-art-school-scan-000.jpg", 
      "images/dear-art-school-scan-01.jpg",
      "images/dear-art-school-scan-02.jpg",
      "images/dear-art-school-scan-03.jpg",
      "images/dear-art-school-scan-04.jpg",
      "images/dear-art-school-scan-05.jpg"],
  },

  {
    category: "editorial",
    width: 40,
    caption: "Poster design for Reality Design Day at KABK",
    media: ["images/RDD-Poster-Web.jpg"],
  },

  {
    category: "editorial",
    width: 40,
    caption: "Lotty Rosenfeld: Esta Linéa es mi Arma",
    description: "This publication weaves personal memory with public gesture, tracing the Rosenfeld family’s journey from Jewish bourgeois life in Breslau through exile to a new beginning in Chile. It shows why Rosenfeld’s white line was more than a sign—it was a powerful weapon of resistance. Designed in collaboration with Marius Schwarz.",
    media: [
      "images/lotty-1.jpg", 
      "images/lotty-3.jpg",
      "images/lotty-4.jpg", 
      "images/lotty-5.jpg",
      "images/lotty-6.jpg", 
      "images/lotty-2.jpg"
    ],
  },


  {
    category: "editorial",
    width: 35,
    caption: "Playdate",
    description: "Playdate is a student-led series of peer-to-peer workshops that I co-host with Alexandra Vitko at the Royal Academy of Art (KABK). Born out of a desire to explore what’s missing from the traditional curriculum, we're trying to create space for interdisciplinary exchange, hands-on learning, and informal critical discussion. Every two weeks, we invite fellow students to lead workshops in their own fields of interest – from ceramics and sound editing to set design and publishing – offering an open, collaborative format for skill-sharing and community building.",
    media: [
      "images/playdate-season2.jpg",
      "images/playdate_session_2_web.png",
      "images/playdate_3_web.png",
      "images/playdate-1.png",
    ],
  },

  {
    category: "editorial",
    width: 34,
    caption: "Rewire Reflections Zine",
    description: "Rewire Reflections is a zine created as part of Rewire Festival’s 2025 Context programme, exploring the sonic textures of the festival. The publication features reflections on body, sound, performance, and multicultural aspects of the lineup, offering new ways of thinking about listening and connection. Designed and produced in collaboration with Teun Hanselman, Puck Pruim, Alexandra Vitko, Pyotr Golub, and Nina Meljac.",
    media: ["images/rewire-zine-launch-v3.jpg", 
      "videos/rewire-animated.mp4"],
  },

    {
    category: "editorial",
    width: 40,
    caption: "T-shirt design",
    media: ["images/party-scan-web-1.jpg", "images/party-scan-web-2.jpg"],
  },

  {
    category: "editorial",
    width: 50,
    caption: "Interview with Carol Seajay",
    description: "Publication of an interview between Suzanne Snider and Carol Seajay.",
    media: ["images/carol-cover-grey.jpg", "images/carol-spread-1.jpg", "images/carol-spread-2.jpg", "images/carol-backcover-grey.jpg"],
  },

  {
    category: "editorial",
    width: 68,
    caption: "Four Times through the Labyrinth",
    description: "Redesign of a book by Jan Wenzel and Olaf Nicolai – a transcript of four lectures originally held in Leipzig in 2010. This version reimagines the book as a scrollable PDF, drawing from the visual language of digital presentations. The design translates that experience into print: images and text are arranged in continuous vertical columns, guiding the reader through the content in a clear, linear flow.",
    media: ["images/labyritnh-misprint-5.jpg", "videos/labyrinth-animated.mp4"],
  },

  {
    category: "editorial",
    width: 30,
    caption: "Rest is The Softest Form of Resistance",
    description: "In this collaborative research project, Alexandra Vitko and I are exploring rest as a form of resistance to capitalism-driven exhaustion. We approach the topic through our personal experiences – one too anxious to sleep, the other too drained to wake up – expressed through both writing and materials: cold, rigid metal versus soft, inviting wool. The outcome is a curated shelf of texts – essays, poems, and reflections by ourselves and others – paired with handcrafted objects made in response to the readings.",
    media: ["images/resting-poster-website2.jpg", "videos/rest-animated.mp4"],
  },

    {
    category: "editorial",
    width: 50,
    caption: "Utopia",
    description: "Redesign of Bernadette Mayer's book Utopia through the prism of a child.",
    media: ["images/utopia-cover-web.jpg", "videos/utopia-animated.mp4"],
  },

  {
    category: "editorial",
    width: 50,
    caption: "Collaborative series of posters for typography class Dancing of Soft of Conversing exhibition.",
    media: ["videos/poster-scans-vertical-grey.mp4"],
  },

  {
    category: "editorial",
    width: 50,
    caption: "Cyanotype animation video",
    media: ["videos/beach_cyano.mp4"],
  },

  {
    category: "editorial",
    width: 30,
    caption: "KABK Graphic Design Open Day Newspaper",
    description: "Newspaper design & navigation system for the Open Day at Royal Academy of Art, The Hague. In collaboration with: Benaiah French, Cliff Vonk and Marie Filatova.",
    media: ["images/gd-newspaper-cover-grey.jpg",
      "images/gd-newspaper-1-grey.jpg", 
      "images/gd-newspaper-2-grey.jpg",
      "images/gd-newspaper-3-grey.jpg"]
  },

  {
    category: "editorial",
    width: 30,
    caption: "'Horses' Music Video Titles",
    media: ["images/liza-cover-1.jpg", 
      "images/liza-titles-1.jpg"],
  },

   //{
   // category: "editorial",
   // width: 30,
   // caption: "Dog on The Beach",
   //media: ["videos/doggy-on-the-beach.mp4"],
 // },

  {
    category: "editorial",
    width: 50,
    caption: "Football Tournament Invitation",
    media: ["videos/tournament.mp4"],
  },
  
  {
    category: "commercial",
    width: 45,
    caption: "Alternativa Film Project",
    description: "Designs for Alternativa Film Project.",
    media: ["images/alternativa-logo.jpg", "images/cu-li-1.jpg", "images/alternativa-prints.jpg", "images/alternativa-posters.jpg", "videos/ny-card-post-final-blue.mp4"],
  },

  {
    category: "commercial",
    width: 45,
    caption: "PEAK Store",
    description: "Social media designs for PEAK Store.",
    media: ["images/magliano-cover.jpg", "images/things.jpg", "images/peak-social-ride.jpg", "images/peak-social-ride-2.jpg", "images/peak-running-club.jpg"],
  },

  {
    category: "commercial",
    width: 45,
    caption: "SHNIT Short Film Festival",
    description: "Design materials for SHNIT Short Film Festival.",
    media: ["images/IMG_3669.jpg", "images/mamm_shnit_experiments.jpg", "images/Facebook.jpg"],
  },
];
