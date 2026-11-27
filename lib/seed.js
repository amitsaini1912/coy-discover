// mock profiles for the demo
// likedMe is only used while seeding (turned into swipe records), never sent to frontend
const raw = [
  ["Aanya", 21, "Delhi University", ["Indie music", "Chai", "Poetry"], "Will judge you by your playlist. Lovingly.", true],
  ["Rohan", 22, "IIT Bombay", ["Football", "Startups", "Biryani"], "Building something. Probably overthinking it.", false],
  ["Ishita", 20, "Christ University, Bengaluru", ["Dance", "Travel", "Photography"], "Golden-hour chaser.", true],
  ["Kabir", 23, "BITS Pilani", ["Guitar", "Hiking", "Coffee"], "Will play Wonderwall only if asked twice.", false],
  ["Meera", 21, "St. Xavier's, Mumbai", ["Theatre", "Books", "Baking"], "Currently rereading the same three novels.", false],
  ["Arjun", 22, "NIT Trichy", ["Cricket", "Gaming", "Memes"], "Sarcasm is my love language.", true],
  ["Saanvi", 20, "Jaipur", ["Art", "Thrifting", "Cats"], "Sketchbook always in my bag.", false],
  ["Vihaan", 24, "Pune", ["Gym", "Cooking", "Podcasts"], "Makes a mean butter chicken.", false],
  ["Diya", 21, "Ashoka University", ["Debate", "Films", "Running"], "Ask me about my Letterboxd.", true],
  ["Aditya", 22, "VIT Vellore", ["Coding", "Anime", "Chess"], "Ranked 1400 on chess.com and proud of it.", false],
  ["Ananya", 23, "Hyderabad", ["Yoga", "Plants", "Jazz"], "37 plants and counting.", false],
  ["Reyansh", 21, "Manipal", ["Surfing", "Travel", "Photography"], "Beach > mountains. Fight me.", true],
  ["Kiara", 22, "Chandigarh", ["Fashion", "Music", "Brunch"], "Will plan the itinerary.", false],
  ["Ayaan", 20, "Jadavpur University", ["Football", "Quizzing", "Rock"], "Quiz club captain.", false],
  ["Myra", 21, "Lady Shri Ram College", ["Writing", "Coffee", "Museums"], "Writes bad poetry on purpose.", true],
  ["Krish", 23, "Bengaluru", ["Cycling", "Startups", "Coffee"], "Knows every café in Indiranagar.", false],
  ["Tara", 22, "Goa", ["Diving", "Music", "Sunsets"], "Island person in a city body.", false],
  ["Ishaan", 21, "IIIT Hyderabad", ["Robotics", "Gaming", "Sci-fi"], "Building a robot that makes chai.", true],
  ["Navya", 20, "Lucknow", ["Kathak", "Food", "Urdu poetry"], "Tunday kebabs are non-negotiable.", false],
  ["Dhruv", 24, "Gurugram", ["Finance", "Tennis", "Travel"], "Excel wizard, terrible dancer.", false],
  ["Riya", 21, "Symbiosis, Pune", ["Marketing", "Dogs", "K-dramas"], "Has a golden retriever named Pickle.", true],
  ["Shaurya", 22, "IIT Delhi", ["Basketball", "Hip-hop", "Sneakers"], "Shoots threes, misses most.", false],
  ["Avni", 23, "Kolkata", ["Painting", "Rabindra Sangeet", "Mishti"], "Rosogolla > rasgulla debate open.", false],
  ["Atharv", 21, "Thapar University", ["Photography", "Bikes", "Mountains"], "Leh trip every summer.", true],
  ["Pari", 20, "Ahmedabad", ["Garba", "Design", "Street food"], "Navratri is my cardio.", false],
  ["Vivaan", 22, "Chennai", ["Carnatic music", "Coding", "Filter coffee"], "Debugs code and ragas alike.", false],
  ["Sara", 21, "Mount Carmel, Bengaluru", ["Volunteering", "Books", "Hiking"], "Shelter volunteer on weekends.", true],
  ["Yash", 23, "Indore", ["Food", "Cricket", "Standup"], "Poha expert. Ask for recommendations.", false],
  ["Anika", 22, "Panjab University", ["Bhangra", "Travel", "Photography"], "Always down for a road trip.", false],
  ["Arnav", 21, "Mumbai", ["Theatre", "Football", "Vinyl"], "Collects records he can't afford.", true],
];

export const ME_ID = "me";

export const me = {
  id: ME_ID,
  name: "You",
};

export const profiles = raw.map(([name, age, place, interests, bio, likedMe], i) => ({
  id: `p${String(i + 1).padStart(2, "0")}`,
  name,
  age,
  place,
  interests,
  bio,
  photo: `https://i.pravatar.cc/600?img=${(i % 70) + 1}`,
  likedMe,
}));
