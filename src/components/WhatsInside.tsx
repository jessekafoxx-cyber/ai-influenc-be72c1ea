import { Play } from "lucide-react";

export const WhatsInside = () => {
  const lessons = [
    { title: "Intro", duration: "03:12" },
    { title: "Find a Winning ClickBank Affiliate Offer", duration: "14:45" },
    { title: "Finding Winning Clickbank Offer", duration: "12:30" },
    { title: "Building Bridge Page", duration: "18:20" },
    { title: "Creating Your AI Influencer", duration: "24:15" },
    { title: "Podcast Clips", duration: "08:50" },
    { title: "Selfie Yapping Videos", duration: "11:05" },
    { title: "Claymotion Video", duration: "09:40" },
    { title: "Vintage Clips", duration: "07:25" },
    { title: "AI Comment Automation", duration: "16:10" },
    { title: "Running Engagement Campaigns", duration: "21:55" },
    { title: "Scaling To Multiple Accounts", duration: "19:30" },
  ];

  return (
    <section
      className="py-24 bg-black relative border-t border-white/10"
      id="whats-inside"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-4">
            What's Inside
          </h2>
          <h3 className="text-4xl md:text-6xl font-headline text-white uppercase leading-tight">
            THE COMPLETE <br />
            <span className="text-yellow-500">CURRICULUM</span>
          </h3>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Everything you need to build, launch, and scale your AI influencer
            business.
          </p>
        </div>

        {/* MacBook Mockup */}
        <div className="relative mx-auto max-w-5xl mb-20">
          {/* Screen */}
          <div className="relative rounded-t-2xl border-4 border-[#1a1a1a] bg-[#0a0a0a] p-4 md:p-8 shadow-2xl overflow-hidden">
            {/* Top bar dots */}
            <div className="absolute top-3 left-4 flex space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
            </div>

            {/* Content Area */}
            <div className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lessons.map((lesson, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-yellow-500/30 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
                        <Play
                          className="w-4 h-4 text-yellow-500 ml-1"
                          fill="currentColor"
                        />
                      </div>
                      <span className="text-gray-200 font-medium group-hover:text-white transition-colors">
                        {lesson.title}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 group-hover:text-yellow-500/70 transition-colors">
                      {lesson.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Base/Keyboard area */}
          <div className="h-6 w-[104%] -ml-[2%] rounded-b-3xl bg-[#1a1a1a] shadow-xl relative border-t border-white/5 flex justify-center">
            <div className="w-32 h-2 bg-[#2a2a2a] rounded-b-md"></div>
          </div>
        </div>

        {/* Done For You Section */}
        <div className="text-center relative z-10 pt-10 border-t border-white/10 max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-yellow-500/5 blur-[100px] -z-10 rounded-full"></div>
          <h3 className="text-3xl md:text-5xl font-headline text-white mb-6 uppercase">
            100% <span className="text-yellow-500">DONE-FOR-YOU</span> AI
            INFLUENCER
          </h3>
          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            With 10 different settings and over 20 different images delivered
            within <span className="text-yellow-500 font-bold">24 hours</span>.
          </p>

          <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://vibe.filesafe.space/1786102580501033067/attachments/027202ac-c802-44c5-96e3-7d63c8ea5fbb.png"
              alt="Done For You AI Influencer Dashboard"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
