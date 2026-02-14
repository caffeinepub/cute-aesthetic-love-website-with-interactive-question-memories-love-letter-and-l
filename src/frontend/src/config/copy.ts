// Centralized copy configuration for all user-facing strings in the application

export const copy = {
  home: {
    question: "Be honest, honey… who do you like the most — me or Ronaldo?",
    buttonYou: "Me",
    buttonRonaldo: "Ronaldo",
    heroAlt: "Football and love animation",
  },
  
  blocks: {
    heading: "Choose Your Journey",
    subheading: "Each path holds something special for you, my love",
    memories: {
      title: "Our Memories",
      description: "Relive our beautiful moments together",
    },
    loveLetter: {
      title: "Love Letter",
      description: "A special message from my heart to yours",
    },
    game: {
      title: "Help Me Fill the Jar",
      description: "Play a fun game and fill our love jar",
    },
  },
  
  memories: {
    heading: "Our Beautiful Memories",
    backButton: "Back",
    scenes: [
      {
        title: "Beach Morning Bliss",
        quotes: [
          "Where the sea meets our love",
          "Forever in your arms",
          "Our perfect morning",
        ],
      },
      {
        title: "Roadside Romance",
        quotes: [
          "Just you, me, and the open road",
          "Under the umbrella of love",
          "Sweet stolen moments",
        ],
      },
      {
        title: "Holding On Together",
        quotes: [
          "Hand in hand, heart to heart",
          "Our bike, our journey",
          "Together is our favorite place",
        ],
      },
    ],
  },
  
  loveLetter: {
    backButton: "Back",
    heading: "To My Sweetest Boy",
    subheading: "Or should I say, my cute husband 💕",
    content: `I know you might think I don't like the idea of marriage, but do I really feel that way now? No, my love. All I want is to start a beautiful life with you... waking up beside you every day, laughing together, sharing my little stories, crying on hard days, holding each other when we feel low, and loving each other even on our worst days.

I want to hug you tight when you're tired, stay your little girl always, and feel safe enough for you to be completely yourself with me too. I want us to fight like silly children and then fall asleep cuddling… to build a beautiful family, travel the world together, live our life fully, and keep loving each other more and more.

And honestly, I miss you so much it hurts. I really want to see you soon. Don't forget you promised me a whole day together... more dates, more memories, just us. So come back soon… because missing you this much is unbearable.

I love you so, so, so, so, so, soooooo muccccchhhhh Daniel… my baby 🐥`,
    stickers: [
      "Keep loving me",
      "I miss you",
      "I love you",
      "Be my princess",
      "You are mine",
      "My lil munchkin",
      "My shuttumani",
    ],
  },
  
  game: {
    heading: "Help Me Fill the Jar 💕",
    backButton: "Back",
    resetButton: "Reset",
    nextButton: "Next Question",
    questionCounter: (current: number, total: number) => `Question ${current} of ${total}`,
    questions: [
      {
        question: "Which one do you think I love the most?",
        options: ["Your Hands", "Your Hair", "Your Smile", "Your Eyes"],
        correctAnswer: 2,
        correctFeedback: "I wish I get to see that beautiful smile every day of my life...",
        incorrectFeedback: "Not the right answer… but the truth is, I adore every single part of you.",
      },
      {
        question: "Among these memories, which moment of ours do you think will stay in my heart forever?",
        options: [
          "The day you waited for so long at Asoka Bakery just to catch a small glimpse of me passing by in a car.",
          "When you came to the railway station with a plushie, just to see me for a moment.",
          "The time you surprised me with a red flower bouquet when I least expected it.",
          "When you came all the way to TVM just to return with me to Alappuzha.",
        ],
        correctAnswer: 1,
        correctFeedback: "Correct! That moment was so special! 💕",
        incorrectFeedback: "Not bad… but that's not the exact answer.\nStill, every moment with you is precious to me, and all of them will stay in my heart forever.",
      },
      {
        question: "Okay, this question is a bit tricky… 😌\nHere you go — when was the first time we kissed?\nHmm… got you there, didn't I?\nNow think carefully baby",
        options: ["Mar 1st", "Apr 19th", "Apr 27th", "June 28th"],
        correctAnswer: 2,
        correctFeedback: "You remember! That magical moment... 😘💕",
        incorrectFeedback: "Ohho… so you don't even remember that? 😌\nWow, I see how it is… that moment meant so much to me.\nIt's okay, dude.. try again.",
      },
    ],
  },
  
  overlay: {
    ronaldo: {
      title: "Wait... What?! 😱",
      message: "Seriously? You picked Ronaldo over me?\nI can't believe this... 😭\n\nOkay fine, I see how it is.\nBut deep down, I know you love me more. 💕",
      buttonText: "I'm Sorry! I Love You More! 💖",
      button: "I'm Sorry! I Love You More! 💖",
    },
    you: {
      title: "Aww, My Love! 💕",
      message: "I knew it! You love me the most!\nYou're the sweetest, and I love you so much too! 😘\n\nNow let's explore what I've prepared for you...",
      buttonText: "Let's Go! 💖",
      button: "Let's Go! 💖",
    },
  },
  
  celebration: {
    emoji: "💋",
    mwah: "Mwah! 💕",
    message: "Baby, you got everything correct… and yes, Happy Valentine's Day. 💕\nI love you so much. 💖",
    closeButton: "Close",
  },
  
  changeRequests: {
    heading: "Request Changes",
    subheading: "Let me know what you'd like to change or improve",
    backButton: "Back",
    categoriesLabel: "What would you like to change?",
    categories: [
      "Home Page",
      "Memories",
      "Love Letter",
      "Love Jar Game",
      "Design/Colors",
      "Other",
    ],
    requestLabel: "Describe your changes",
    requestPlaceholder: "Tell me what you'd like to change, add, or improve...",
    copyButton: "Copy to Clipboard",
    successToast: "Copied to clipboard!",
    errorToast: "Failed to copy. Please try again.",
  },
};
