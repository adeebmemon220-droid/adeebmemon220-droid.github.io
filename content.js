/* =====================================================================
   EDIT THIS FILE. Everything written on the site comes from here.
   (Open it with Notepad or VS Code, change the text, save, refresh.)

   A few rules so nothing breaks:
   • Short text goes between "double quotes".
   • Long text goes between `backticks` (the key left of 1).
     Apostrophes and quotes are fine inside backticks.
     Just don't type a backtick inside your own text.
   • Leave an empty line between paragraphs.
   • Every { ... } block in a list ends with a comma.
   • {name} anywhere is replaced with her name.

   If the page goes blank after an edit, the last thing you changed
   is missing a comma, a quote, or a backtick.
   ===================================================================== */

window.SITE = {

  /* ---------- The basics ---------- */

  herName: "Meri Jaan",   // her name, or the nickname she likes best
  yourName: "",           // optional: your name, signed under the final paragraph

  dateLine: "12th December 2026",  // small line above "Happy Birthday"
  subtitle: "I made you a little something, something you can always keep (unlike our chats that you deleted 🥰)",

  togetherSince: "",      // the day you got together, written "YYYY-MM-DD", e.g. "2023-02-14". Leave "" to hide the day counter.
  togetherLabel: "days of us, and counting",

  music: "",              // optional: put an .mp3 next to index.html and write its file name here, e.g. "our-song.mp3"


  /* ---------- The story, one chapter at a time ----------
     Each chapter opens on its own full-screen page.
     look = the mood of that chapter's pages:
       "faded"  grey and quiet
       "soft"   cream with a pink glow
       "rose"   warm pink
       "empty"  a blank page with just your text in the middle      */

  chapters: [
    {
      title: "Life before you",
      look: "faded",
      text: `It has been years now and I dont think I even remember a life before you all that well. So bleak and barren, wasn't even sure what I was missing, perhaps waiting for a miracle to change it around. And then you walked in, my miracle.

      Everything just felt so ordinary before you. Then you walked in, changing everything in my life without even realising it. You made the simplest moments feel special, gave me reasons to smile out of nowhere, and made me understand what it feels like to genuinely care about someone.`,
    },
    {
      title: "When we met",
      look: "soft",
      text: `I still remember seeing you for the first time. I remember reading all your posts on verse, trying to figure out what on earth I could possibly say to make you think, "Wow, this guy is actually interesting" 😭. Nights of research, patiently waiting for you to post something, anything, that I could use as an excuse to start a conversation with you. And honestly, talking to you just felt so easy. Except for the part where I was constantly trying to impress you, and somehow, it didn't even work most of the time 😭

      And then I remember seeing you for the first time. That pink dress, those long, beautiful hair, and you looking absolutely breathtaking 🫠 I swear, I fell for you so baddd. I don't think you even realized how much of an effect you had on me that day.

      Then came months of me trying my absolute best to win you over, making advances, finding excuses to talk to you, and hoping that one day you'd finally be mine. It took sooo much effort and you were worth every single second of it. Every conversation, every little interaction, every moment of getting closer to you led me to something I now treasure more than anything.

      And somehow, all those little attempts to impress a girl I found incredibly interesting turned into the most beautiful love story I could've ever asked for. You ended up giving me some of the best years of my life, and I genuinely couldn't possibly thank you enough for that. If I could go back and do it all over again, I'd still choose to read every post, subtly flirt with you every chance I had, send the risky texts with all the courage I had, fight you all over again over silly things only we could fight over, try a hundred different ways to get your attention and make you mine again ❤️`,
    },
    {
      title: "Life with you",
      look: "rose",
      text: `Honestly, don't even know where to begin this one. We've had so many up and downs, but I'll try to be a bit more chronological here.

      I remember the first few months of my life with you. I have always been so impatient god, especially with you meri jaan. I just wanted to be able to call you mine so early because I didn't like how attached I had become with nothing to call you. I tried sooo many times, made you sign a nikah nama 😭, made terms and everything, just to be able to finally call you mine. I love how it didnt occur overnight, it occured over weeks and months and I didn't even realise we had so slowly bonded together, almost like we were meant for eachother. Thinking of all that makes me smile uncontrollably all the time. I write these at night because I can't control the random happy tears that fall down my face or the smile, ear-to-ear, that everyone will be asking me questions about.

      We've seen so many patches together, back when you went to india, when I was doing my housejob, then working at that hospital, and now your uni. I wish I could write about all of them alag se because isw I have so much to write aboutt lekin then it would be less of a birthday wish and more of me just yapping. But I just wanted to say each one of our patches, good or bad, has made me fall in love with you even more than before.

      Back when you were in India, I was constantly stalking you on snap map, watching where you'd go, always jealous about you going to university and other guys seeing you, randomly getting snaps from you (the best part), just waiting for you to go back to saudi so our life could be normal again.

      Okay sorry im writing about all of them again, right after I said I shouldnt 😭

      I just loveddd every single thing with you these past few years. No matter how many times we stopped talking or how bad our fights got, we always found our way back to eachother. Watching movies with you, constantly yapping to you about my day (aap tou batati nahi hain), praying day and night you get into your dream university, theres just sm I want to write about but also that I'm so incredibly proud of the woman you are and how far you've come despite of everything, even if you don't realise it.

      You're the strongest woman I know, and you deserve the whole world, absolutely the best. You're just so kind and caring my love, I hope that part of you never goes away. I'm the luckiest man in the world, having the privilege of calling you my girl and I pray this luck stays with me forever, I really do. I am so incredibly grateful to have you in my life meri jaan (even though you always try to stay busy and not be here).

      I love you forever and always<3`,
    },
    {
      title: "Life after you",
      look: "empty",
      text: `Hello? Why are you here? There's nothing to see here.`,
    },
  ],


  /* ---------- The pictures ----------
     Shown one at a time, in this order.
     photo = the file in the "photos" folder. Names must match exactly, capitals included.
     date  = handwritten under the photo.
     text  = your note below it (optional).                                        */

  picturesTitle: "Us, in pictures",
  picturesIntro: "",
  pictures: [
    {
      photo: "photos/nikah-nama.jpg",
      date: "9th October 2024",
      text: `I remember this just being amusing to you but I desperately wanted to call you my girl, so we each had different intentions signing it 😭 It still took me a few months after this to officially make you mine <3

      P.S love your signature`,
    },
    {
      photo: "photos/reconciliation-treaty.jpg",
      date: "22nd November 2024",
      text: `We had a whole kalesh because you wouldnt send me enough snaps, you were holding back (i was just so impatient to call you my babygirl), and also you were very absent during this time. I only ended the kalesh when you signed this treaty, a treaty bigger than the treaty of Versailles btw`,
    },
    {
      photo: "photos/first-love-letter.jpg",
      date: "12th April 2025",
    },
    {
      photo: "photos/love-you-too.jpg",
      date: "25th May 2025",
      text: `The first time you told me you love me too🫠`,
    },
    {
      photo: "photos/love-you-first.jpg",
      date: "11th June 2025",
      text: `First time you told me you love meee khuddd (a little black male was needed 👨🏿)`,
    },
    {
      photo: "photos/us-drawing.jpg",
      date: "14th October 2025",
      text: `Us?`,
    },
    {
      photo: "photos/false-accusations.jpg",
      date: "",
      text: `A whole list of false accusations, keeps updating every now and then

      God I love her even more today`,
    },
  ],


  /* ---------- Letters (switched off) ----------
     The list is empty, so this section doesn't show.
     To bring it back, add letters like this, each one a sealed envelope she taps to read:
       { title: "On your birthday", date: "December 2026", body: `Your letter here.` },   */

  lettersTitle: "Words I wrote you",
  lettersIntro: "Open them in any order. Or all at once.",
  letterStyle: "handwritten",   // "handwritten" or "typed"

  letters: [],


  /* ---------- The final paragraph (comes right after the pictures) ----------
     As she scrolls, the words light up one by one.                  */

  finaleTitle: "One last thing",
  finale: `I couldnt add any of our pictures together, because mind you we don't have any, not even on video calls because you disable your mic everytime we call phir camera tou door ki baat 🥰 I wrote so much more but then I deleted it because it felt like it was too long for a birthday wish.

  Again, happy birthday my love <3

  I dont know where this takes us, but I do know I am at my happiest around you. I wish things work out for us the way we want, but even if they don't I'll cherish every single moment I have had the privilege of spending with you. I would happily take the chance to do it all over again if I had one. You've given me the best few years of my life and you've been nothing less of a gift for me. There is more I want to say here but I dont want you to get emotional reading it, bless your sweet little heart. I hope I get to meet you soon, I really am trying to.

  I love you <3`,
  signoff: "",   // optional line under the paragraph, e.g. "Forever yours," (shown with yourName below it)


  /* ---------- The ending: a cake she can blow out ---------- */

  wishTitle: "Make a wish",
  wishDone: "Happy birthday, {name}. Here's to every year after this one, together.",

};
