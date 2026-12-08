// Bonus rounds are separate from the dated daily schedule; future dailies stay a surprise.
const stories = [
['The choir of squeaky shoes','A school hallway suddenly sounds like a flock of birds.','A surprise floor polish turned an ordinary walk into an accidental concert.',[
['Why does every step sound like a duck?','The freshly polished floor makes our sneakers squeak.'],['Who started the rhythm at the lockers?','The percussion club discovered the squeaks could keep a beat.'],['Why is the principal recording the hallway?','She wants the sound for the school talent show.']]],
['The mislabeled fish','A grocery list takes a very strange turn.','A voice assistant misunderstood a request for dish soap.',[
['Why does the list say “one philosophical fish”?','The voice assistant heard “dish soap” very creatively.'],['Did anyone actually buy a fish?','No, but I did bring home the lemon-scented soap.'],['What should we name the shopping list?','Socrates. It clearly has questions about everything.']]],
['The train-platform gardener','A forgotten flowerpot finds a new purpose.','A commuter left seedlings for neighbors to take home.',[
['Who put basil seedlings on the platform?','I had too many after starting my kitchen garden.'],['What does the paper sign say?','“Take one home, and tell me what you cook.”'],['Why are there recipes next to the pots?','Other commuters added their favorite basil ideas.']]],
['The reluctant magician','A party trick goes off script in a charming way.','The magician’s rabbit preferred a nap to a dramatic entrance.',[
['Why is the top hat moving?','The rabbit fell asleep inside before the show.'],['Where did the playing cards go?','A gust of wind dealt them across the birthday cake.'],['Did the magic show have a finale?','Yes. The audience applauded the rabbit for waking up.']]],
['The backwards postcard','A postcard arrives before its sender has left town.','A vacation was postponed, but the postcard still made a friend smile.',[
['How did your postcard arrive before your trip?','I mailed it early, then our train was delayed a day.'],['Why is there a picture of a lighthouse?','That’s the first place we plan to visit when we arrive.'],['Should I wait to read your message?','Read it now! I already know I’ll be thinking of you.']]],
['The silent disco pigeon','A park visitor inspires an unusual dance party.','A pigeon bobbing near a headphone-wearing dancer brought strangers together.',[
['Why is that pigeon bobbing its head?','It’s walking beside the person dancing with headphones on.'],['Where did the music come from?','The dancer shared one earbud with a friend.'],['How did a crowd start dancing?','Someone offered spare headphones and everyone joined in.']]],
['The lemon tree agreement','Two neighbors negotiate a very fragrant deal.','A lemon tree growing across a fence led to a shared lemonade stand.',[
['Whose lemons are hanging over the fence?','The tree is mine, but the branch is visiting your yard.'],['Can I pick the ripe ones?','Of course, if you save me a glass of lemonade.'],['Why is there a little table by the gate?','We decided to share the lemonade with the whole street.']]],
['The aquarium detective','A missing object turns up in an unexpected place.','A shiny keychain fell into an empty display during aquarium maintenance.',[
['Where did my silver keychain go?','It slipped into the empty starfish tank during cleaning.'],['Why was the tank empty?','The starfish were safely moved while we washed the glass.'],['Who found the keychain?','The caretaker spotted it when the light caught the metal.']]],
['The picnic with no sandwiches','A group of friends makes the best of a mix-up.','Each friend thought someone else was bringing sandwiches, so they invented a snack picnic.',[
['Who brought the sandwiches?','Apparently none of us; I thought you had them.'],['Why are there twelve apples?','Everyone remembered fruit, even if we forgot the bread.'],['What are we eating for lunch?','Apple slices, cheese, and the crackers from my backpack.']]],
['A note for the moon','A child’s question finds an answer from an unexpected neighbor.','An amateur astronomer helped a child learn about the moon.',[
['Who taped a question about the moon to the gate?','My kid wants to know why it changes shape.'],['Why did someone leave a telescope?','Our neighbor offered to show us the moon tonight.'],['Did you find out where the missing moon goes?','It’s still there; sunlight just reaches a different part.']]],
['The coat-pocket orchestra','An old coat contains a tiny mystery.','A musician found souvenirs from a long-ago performance in a borrowed coat.',[
['Why does this coat pocket contain a violin pick?','It belonged to the musician who borrowed the coat last winter.'],['What is the faded ticket for?','Our first little concert at the community hall.'],['Should I throw away the crumpled program?','Please keep it. That was the night our band met.']]],
['The unexpected tide pool','A beach cleanup becomes a small science lesson.','Volunteers discovered sea creatures in a tide pool and gave them room to thrive.',[
['Why did the cleanup team put a circle around the rocks?','There’s a tide pool there, and we don’t want to step in it.'],['What is the tiny creature waving from the shell?','A hermit crab checking whether the coast is clear.'],['Why are the children sketching instead of collecting shells?','They’re recording what they see and leaving the animals at home.']]]
];
export const bonusPuzzles = stories.map(([title,intro,reveal,pairs],index)=>({id:index+1,title,intro,reveal,difficulty:'Beginner',pairs:pairs.map(([parent,reply],i)=>({id:i,parent,reply}))}));
// Resume a started round first, then select the next unseen story. Never silently repeat.
export function nextBonusIndex(games = {}) {
  const unfinished = bonusPuzzles.findIndex((_, i) => games[i] && !games[i].complete);
  return unfinished !== -1 ? unfinished : bonusPuzzles.findIndex((_, i) => !games[i]?.complete);
}
