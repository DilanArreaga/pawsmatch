import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, MapPin, Filter } from "lucide-react";

const pets = [
  { id: 1, name: "Luna", type: "dog", breed: "Golden Retriever", age: "2 años", location: "Guatemala City", image: "https://images.dog.ceo/breeds/retriever-golden/n02099601_1094.jpg", bio: "Soy una perra alegre y amorosa que adora jugar en el parque." },
  { id: 2, name: "Milo", type: "cat", breed: "Siamés", age: "3 años", location: "Antigua", image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Siam_lilacpoint.jpg", bio: "Soy tranquilo y elegante, me encanta dormir al sol." },
  { id: 3, name: "Zeus", type: "dog", breed: "Labrador", age: "1 año", location: "Quetzaltenango", image: "https://images.dog.ceo/breeds/labrador/n02099712_4323.jpg", bio: "Soy energético y leal, busco una familia activa." },
  { id: 4, name: "Nala", type: "cat", breed: "Persa", age: "4 años", location: "Guatemala City", image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Gatto_europeo4.jpg", bio: "Soy cariñosa y tranquila, perfecta para apartamentos." },
  { id: 5, name: "Rocky", type: "dog", breed: "Bulldog", age: "2 años", location: "Escuintla", image: "https://images.dog.ceo/breeds/bulldog-english/jager.jpg", bio: "Soy relajado y divertido, me llevo bien con niños." },
  { id: 6, name: "Cleo", type: "cat", breed: "Maine Coon", age: "2 años", location: "Antigua", image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Maine_Coon_cat_by_Tomitheos.JPG", bio: "Soy grande y juguetona, casi como un perro pero gato." },
];

type FilterType = "all" | "dog" | "cat";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<number[]>([]);
  const [passed, setPassed] = useState<number[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [location, setLocation] = useState("");
  const [showMatch, setShowMatch] = useState(false);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const filteredPets = pets.filter((pet) => {
    const typeMatch = filter === "all" || pet.type === filter;
    const locationMatch = location === "" || pet.location.toLowerCase().includes(location.toLowerCase());
    return typeMatch && locationMatch;
  });

  const currentPet = filteredPets[currentIndex];

  const handleSwipe = (liked: boolean) => {
    if (!currentPet) return;
    setDirection(liked ? "right" : "left");
    setTimeout(() => {
      if (liked) {
        setMatches((prev) => [...prev, currentPet.id]);
        setShowMatch(true);
        setTimeout(() => setShowMatch(false), 2000);
      } else {
        setPassed((prev) => [...prev, currentPet.id]);
      }
      setCurrentIndex((prev) => prev + 1);
      setDirection(null);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4">
      {/* Header */}
      <div className="w-full max-w-md mb-4">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 text-center shadow-lg">
          <h1 className="text-3xl font-bold text-white">🐾 PawsMatch</h1>
          <p className="text-white/70 text-sm">Encuentra tu compañero perfecto</p>
        </div>
      </div>

      {/* Filters */}
      <div className="w-full max-w-md mb-4">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} className="text-white" />
            <span className="text-white text-sm font-medium">Filtros</span>
          </div>
          <div className="flex gap-2 mb-3">
            {(["all", "dog", "cat"] as FilterType[]).map((type) => (
              <button
                key={type}
                onClick={() => { setFilter(type); setCurrentIndex(0); }}
                className={`flex-1 py-1.5 rounded-xl text-sm font-medium transition-all ${
                  filter === type
                    ? "bg-white text-purple-600"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                {type === "all" ? "Todos" : type === "dog" ? "🐶 Perros" : "🐱 Gatos"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2">
            <MapPin size={14} className="text-white/70" />
            <input
              type="text"
              placeholder="Filtrar por ubicación..."
              value={location}
              onChange={(e) => { setLocation(e.target.value); setCurrentIndex(0); }}
              className="bg-transparent text-white placeholder-white/50 text-sm outline-none flex-1"
            />
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-md">
        {currentPet ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPet.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: direction === "right" ? 300 : direction === "left" ? -300 : 0,
                rotate: direction === "right" ? 15 : direction === "left" ? -15 : 0,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="backdrop-blur-md bg-white/15 border border-white/20 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-80">
                <img
                  src={currentPet.image}
                  alt={currentPet.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h2 className="text-white text-2xl font-bold">{currentPet.name}</h2>
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <span>{currentPet.breed}</span>
                    <span>•</span>
                    <span>{currentPet.age}</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/70 text-xs mt-1">
                    <MapPin size={12} />
                    <span>{currentPet.location}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-white/80 text-sm">{currentPet.bio}</p>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleSwipe(false)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/20 hover:bg-red-400/40 border border-white/20 text-white transition-all hover:scale-105"
                  >
                    <X size={20} />
                    <span>Pasar</span>
                  </button>
                  <button
                    onClick={() => handleSwipe(true)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/20 hover:bg-green-400/40 border border-white/20 text-white transition-all hover:scale-105"
                  >
                    <Heart size={20} />
                    <span>Adoptar</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 text-center shadow-2xl">
            <p className="text-4xl mb-4">🐾</p>
            <p className="text-white text-xl font-bold">¡No hay más mascotas!</p>
            <p className="text-white/70 text-sm mt-2">Matches: {matches.length} | Pasados: {passed.length}</p>
            <button
              onClick={() => { setCurrentIndex(0); setMatches([]); setPassed([]); }}
              className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all"
            >
              Volver a empezar
            </button>
          </div>
        )}
      </div>

      {/* Match notification */}
      <AnimatePresence>
        {showMatch && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 backdrop-blur-md bg-green-400/30 border border-green-400/50 rounded-2xl px-6 py-3 text-white font-bold shadow-2xl"
          >
            💚 ¡Es un Match!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="w-full max-w-md mt-4">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-3 flex justify-around shadow-lg">
          <div className="text-center">
            <p className="text-white font-bold text-lg">{matches.length}</p>
            <p className="text-white/60 text-xs">Matches 💚</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-lg">{passed.length}</p>
            <p className="text-white/60 text-xs">Pasados ❌</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-lg">{filteredPets.length - currentIndex > 0 ? filteredPets.length - currentIndex : 0}</p>
            <p className="text-white/60 text-xs">Restantes 🐾</p>
          </div>
        </div>
      </div>
    </div>
  );
}