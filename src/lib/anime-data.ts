import type { Anime } from '@/lib/types';

export const animeList: Omit<Anime, 'imageURL'>[] = [
  // Action
  {
    title: "Jujutsu Kaisen",
    genre: "Action",
    ageRating: "15-18",
    rating: 8.7,
    description: "A boy swallows a cursed talisman and becomes cursed. He enters a shaman's school to find the demon's other parts and exorcise himself.",
    malURL: "https://myanimelist.net/anime/40748/Jujutsu_Kaisen",
  },
  {
    title: "Attack on Titan",
    genre: "Action",
    ageRating: "18+",
    rating: 9.0,
    description: "After his hometown is destroyed, a young boy vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.",
    malURL: "https://myanimelist.net/anime/16498/Shingeki_no_Kyojin",
  },
  {
    title: "My Hero Academia",
    genre: "Action",
    ageRating: "10-14",
    rating: 8.4,
    description: "In a world where people with superpowers are the norm, a boy without them is determined to enroll in a prestigious hero academy and learn what it really means to be a hero.",
    malURL: "https://myanimelist.net/anime/31964/Boku_no_Hero_Academia",
  },
  // Romance
  {
    title: "Your Lie in April",
    genre: "Romance",
    ageRating: "10-14",
    rating: 8.8,
    description: "A piano prodigy who lost his ability to play after a traumatic event is drawn back to music by a free-spirited violinist.",
    malURL: "https://myanimelist.net/anime/23273/Shigatsu_wa_Kimi_no_Uso",
  },
  {
    title: "Kaguya-sama: Love Is War",
    genre: "Romance",
    ageRating: "15-18",
    rating: 8.5,
    description: "Two high school geniuses, the student council president and vice president, are too proud to confess their love and scheme to make the other confess first.",
    malURL: "https://myanimelist.net/anime/37999/Kaguya-sama_wa_Kokurasetai__Tensai-tachi_no_Renai_Zunousen",
  },
  {
    title: "Fruits Basket",
    genre: "Romance",
    ageRating: "10-14",
    rating: 8.6,
    description: "After a family tragedy, a high school girl gets involved with a mysterious family whose members are cursed to turn into animals of the Chinese zodiac.",
    malURL: "https://myanimelist.net/anime/38680/Fruits_Basket_1st_Season",
  },
  // Comedy
  {
    title: "Konosuba",
    genre: "Comedy",
    ageRating: "15-18",
    rating: 8.1,
    description: "A shut-in teen is sent to a fantasy world after a ridiculous death and forms a dysfunctional party with a goddess, a wizard, and a crusader.",
    malURL: "https://myanimelist.net/anime/30831/Kono_Subarashii_Sekai_ni_Shukufuku_wo",
  },
  {
    title: "Spy x Family",
    genre: "Comedy",
    ageRating: "10-14",
    rating: 8.6,
    description: "A spy has to 'build a family' to execute a mission, not realizing that the girl he adopts as a daughter and the woman he agrees to be in a fake marriage with are a mind reader and an assassin.",
    malURL: "https://myanimelist.net/anime/50265/Spy_x_Family",
  },
  // Slice of Life
  {
    title: "Natsume's Book of Friends",
    genre: "Slice of Life",
    ageRating: "10-14",
    rating: 8.5,
    description: "A teenage boy who can see spirits inherits a book from his grandmother that allows him to control spirits, and he spends his time dissolving the contracts and freeing them.",
    malURL: "https://myanimelist.net/anime/4081/Natsume_Yuujinchou",
  },
  {
    title: "Mushishi",
    genre: "Slice of Life",
    ageRating: "15-18",
    rating: 8.7,
    description: "A 'Mushi Master' travels to help people who are suffering from problems caused by supernatural creatures called Mushi.",
    malURL: "https://myanimelist.net/anime/457/Mushishi",
  },
  // Horror
  {
    title: "The Promised Neverland",
    genre: "Horror",
    ageRating: "15-18",
    rating: 8.6,
    description: "A group of the smartest kids at a seemingly perfect orphanage uncover its dark and twisted secret, and they conspire to escape.",
    malURL: "https://myanimelist.net/anime/37779/Yakusoku_no_Neverland",
  },
  {
    title: "Parasyte: The Maxim",
    genre: "Horror",
    ageRating: "18+",
    rating: 8.3,
    description: "A 17-year-old high school student's right hand is taken over by a parasitic alien, forcing them to coexist and fight other parasites.",
    malURL: "https://myanimelist.net/anime/22535/Kiseijuu__Sei_no_Kakuritsu",
  },
  // Drama
  {
    title: "A Silent Voice",
    genre: "Drama",
    ageRating: "15-18",
    rating: 9.0,
    description: "A young man is ostracized by his classmates after he bullies a deaf girl to the point where she moves away. Years later, he sets off on a path for redemption.",
    malURL: "https://myanimelist.net/anime/28851/Koe_no_Katachi",
  },
  {
    title: "Violet Evergarden",
    genre: "Drama",
    ageRating: "10-14",
    rating: 8.6,
    description: "In the aftermath of a great war, a young ex-soldier girl gets a job as a ghostwriter to understand the words her beloved major said to her.",
    malURL: "https://myanimelist.net/anime/33352/Violet_Evergarden",
  },
  // Fantasy
  {
    title: "Fullmetal Alchemist: Brotherhood",
    genre: "Fantasy",
    ageRating: "15-18",
    rating: 9.1,
    description: "Two brothers lose their mother to an incurable disease. With the power of 'alchemy', they use a forbidden human transmutation to resurrect her, but it goes horribly wrong.",
    malURL: "https://myanimelist.net/anime/5114/Fullmetal_Alchemist__Brotherhood",
  },
  {
    title: "Made in Abyss",
    genre: "Fantasy",
    ageRating: "18+",
    rating: 8.4,
    description: "An orphan girl and her robot friend descend into a vast, mysterious pit full of strange creatures and ancient relics, hoping to find her long-lost mother.",
    malURL: "https://myanimelist.net/anime/34599/Made_in_Abyss",
  },
  // Sci-Fi
  {
    title: "Steins;Gate",
    genre: "Sci-Fi",
    ageRating: "15-18",
    rating: 9.1,
    description: "A group of friends have customized their microwave into a device that can send text messages to the past, leading to unforeseen consequences.",
    malURL: "https://myanimelist.net/anime/9253/Steins_Gate",
  },
  {
    title: "Cowboy Bebop",
    genre: "Sci-Fi",
    ageRating: "15-18",
    rating: 8.9,
    description: "In 2071, a ragtag crew of bounty hunters on a spaceship chase down the solar system's most dangerous criminals for the right price.",
    malURL: "https://myanimelist.net/anime/1/Cowboy_Bebop",
  },
   // Thriller
  {
    title: "Death Note",
    genre: "Thriller",
    ageRating: "15-18",
    rating: 9.0,
    description: "A high school student discovers a supernatural notebook that allows him to kill anyone by writing their name in it, and he decides to use it to create a crime-free world.",
    malURL: "https://myanimelist.net/anime/1535/Death_Note",
  },
  {
    title: "Erased",
    genre: "Thriller",
    ageRating: "15-18",
    rating: 8.5,
    description: "A young man with the ability to travel back in time a few minutes before a life-threatening incident is sent back 18 years to prevent a tragedy involving his mother and classmates.",
    malURL: "https://myanimelist.net/anime/31043/Boku_dake_ga_Inai_Machi",
  }
];
