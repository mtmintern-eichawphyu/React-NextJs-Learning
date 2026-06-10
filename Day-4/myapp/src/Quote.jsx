import { useEffect, useState } from "react";

// 🟢 နောက်ခံတွင် ပြသရမည့် ကိတ်မုန့်ပုံအလှများ
const BACKGROUND_IMAGES = [
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1535141192574-5d4897c13636?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1464305795204-6f5bdf7aff91?w=800&auto=format&fit=crop&q=80"
];

export function Quote() {
  const [quote, setQuote] = useState("Loading...");
  const [author, setAuthor] = useState("");
  const [bgIndex, setBgIndex] = useState(0);

 
  useEffect(() => {
    fetch("https://dummyjson.com/quotes/random")
      .then((res) => res.json())
      .then((data) => {
        setQuote(data.quote);
        setAuthor(data.author);
      })
      .catch((err) => console.log("Error:", err));
  }, [bgIndex]);

 
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex justify-center items-center my-2">
      
      
      <div 
        style={{ backgroundImage: `url(${BACKGROUND_IMAGES[bgIndex]})` }}
        className="relative p-2 bg-cover bg-center border border-amber-900/10 rounded-2xl max-w-7xl  w-full h-80 flex flex-col justify-center items-center text-center shadow-lg overflow-hidden transition-all duration-1000 ease-in-out"
      >
        
        <div className="absolute inset-0 bg-black/40 z-0" />

        <div className="relative z-10 w-full max-w-xl  p-5 rounded-xl space-y-3">
          
          {/* Quote Text */}
          <p className="italic text-base md:text-xl text-amber-50 font-serif leading-relaxed drop-shadow-md">
            "{quote}"
          </p>
          
          {/* Author Name */}
          <p className="text-right font-bold text-amber-300 text-sm md:text-base drop-shadow-sm pr-2">
            — {author}
          </p>

        </div>

      </div>

    </div>
  );
}