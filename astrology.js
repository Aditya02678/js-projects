const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];
const compliment = [
  "You light up the room.",
  "Your kindness is a balm to all who encounter it.",
  "You have the best laugh.",
  "I'm grateful to know you.",
  "Your perspective is refreshing.",
  "You're a gift to those around you.",
  "You are one of a kind.",
  "I appreciate your honesty.",
  "You have impeccable manners.",
  "Your creativity is limitless.",
  "You're so thoughtful.",
  "You are making a difference.",
  "Talking to you makes my day.",
  "Your courage is inspiring.",
  "You have a great sense of humor.",
  "You are an incredible human.",
  "You're more fun than bubble wrap.",
  "You are stronger than you know.",
  "You always know how to have fun.",
  "Being around you is a happy little vacation.",
  "Your potential is vast and wonderful.",
  "You always find the silver lining.",
  "It's great to have you on my team.",
  "You're a brilliant problem-solver.",
  "Your confidence is infectious.",
  "You bring out the best in other people.",
  "You are the most perfect you there is.",
  "Your enthusiasm is contagious.",
  "You are a great listener.",
  "You have a beautiful way with words.",
  "You have a fantastic eye for design.",
];

const victimCompliments = [
  "You have a great sense of humor.",
  "You are an excellent listener.",
  "Your creativity is inspiring.",
  "You have a very calming presence.",
  "Your dedication is impressive.",
  "You're an incredibly thoughtful person.",
  "Your positive attitude is contagious.",
  "You have a knack for making people feel comfortable.",
  "You are very resilient and strong.",
  "Your kindness doesn't go unnoticed.",
  "You always have the best ideas.",
  "Your ability to stay calm under pressure is admirable.",
  "You're a brilliant problem-solver.",
  "You make a real difference in the lives of others.",
  "Your passion for what you do is clear to everyone.",
  "You always find a way to get things done.",
  "Your sincerity is one of your best qualities.",
  "You have a wonderful perspective on things.",
  "You are a great role model.",
  "You're a joy to be around.",
];

const recommendation = [
  "Offer water to the sun each morning to enhance confidence and vitality.",
  "Chant the Mahamrityunjaya Mantra daily for protection and good health.",
  "Wear a specific gemstone, like a pearl for the moon, to balance planetary energy (after consulting an expert).",
  "Donate food or items on specific days to pacify planetary influences, such as black sesame on Saturdays for Saturn.",
  "Perform a puja or ritual to appease planetary lords, like worshiping Lord Hanuman to overcome obstacles.",
  "Observe fasts on certain days of the week associated with a specific planet to strengthen its positive effects.",
  "Use colors associated with favorable planets in your clothing or home decor, such as yellow for Jupiter or green for Mercury.",
  "Light a ghee lamp in your home temple morning and evening to remove negative energy.",
  "Keep a silver item with you to enhance the moon's effects on your mind and emotions.",
  "Feed stray animals and birds to create good karma and lessen negative planetary influences.",
  "Wake up early during Brahma Muhurta (4-6 AM) to harness spiritual energy.",
  "Maintain a clean and clutter-free home to allow for free energy flow.",
  "Keep a Tulsi (holy basil) plant at home to attract positive vibrations.",
  "Offer milk to a Banyan tree to help with issues related to Mars.",
  "Help disabled or elderly people to balance the effects of Saturn.",
  "Drink water from a copper vessel to balance the body's energy.",
  "Meditate regularly to reduce emotional weight, especially when Saturn is affecting you.",
  "Keep a Sri Yantra at home to attract financial prosperity.",
  "Avoid eating during an eclipse to avoid negative energetic effects.",
  "Sleep with your head toward the east for better mental peace.",
  "Chant 'Om Namah Shivaya' to promote spiritual development and soothe the mind.",
  "Wear a solid gold item around your neck to strengthen Jupiter.",
  "Use fragrance like rosewater or natural perfumes to enhance Venus's energy.",
  "Maintain personal hygiene and keep surroundings clean to support Mercury.",
  "Give milk to dogs, especially those that are black and white.",
  "Avoid consuming alcohol, especially for those with a weak Jupiter influence.",
  "Keep your hair and beard neat and clean, especially when trying to balance Venus's energies.",
  "Practice forgiveness and let go of arguments to help balance planetary energies.",
  "Offer sweets to young girls for remedies related to the moon.",
  "Apply a tilak of turmeric on your forehead to strengthen Jupiter.",
];

const astrologicalPredictions = [
  "A challenging transit in your house of career could lead to an unexpected job change. Stay flexible and open to new opportunities.",
  "Expect a major revelation concerning a long-term friendship. The truth may be difficult, but will ultimately strengthen the bond.",
  "Your finances are looking up this quarter. A sudden and unexpected windfall of money could be coming your way.",
  "Focus on your personal growth this year. The universe is aligned to help you make a significant breakthrough in your emotional and spiritual life.",
  "A romantic relationship may face a serious test. Communication and honesty will be crucial for navigating through the challenge.",
  "Travel plans may encounter delays or cancellations. It's best to stay put for now and focus on domestic affairs.",
  "Your creative energies are at an all-time high. Channel this inspiration into a new project or hobby.",
  "Health matters require your attention. Pay close attention to your body's signals and prioritize rest.",
  "A past mistake or unresolved issue may resurface. Facing it with courage will bring about a long-needed sense of closure.",
  "New opportunities for learning or higher education are on the horizon. Don't be afraid to take a leap of faith.",
  "Your communication skills will be especially sharp this month. It's an excellent time for negotiations or important conversations.",
  "Beware of minor conflicts within your family. Try to be the peacemaker and avoid taking sides.",
  "A new person entering your life could become a significant mentor or guide. Keep an open mind when meeting new people.",
  "Be cautious with your spending habits. A period of financial uncertainty is possible, so it's wise to save now.",
  "A long-held ambition or goal will finally come to fruition. Your hard work is about to pay off.",
  "You may feel a strong desire to rearrange your living space. This is a great time to declutter and refresh your home.",
  "Your social life is about to get a boost. Expect invitations to gatherings that will expand your network.",
  "A period of introspection is needed. Take time for solitude to reconnect with your true desires and priorities.",
  "An old acquaintance will unexpectedly reach out. This reunion could bring back fond memories and new possibilities.",
  "Your self-discipline will be tested. Staying focused on your routine will be key to maintaining your stability.",
];

const form = document.getElementById("astro");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;

  const surname = document.getElementById("Surname").value;
  const day = parseInt(document.getElementById("day").value);

  const Month = parseInt(document.getElementById("Month").value);

  const Year = parseInt(document.getElementById("Year").value);

  const text = `Hi ${name} ${surname}, Your Zodiacsign is ${
    zodiacSigns[Month - 1]}. ${compliment[day - 1]}. ${victimCompliments[Year % 20]}. ${recommendation[(day * Month) % 30]}. ${astrologicalPredictions[(day * Year) % 20]} `;

  document.getElementById("result").textContent = text;


  form.reset()
});
