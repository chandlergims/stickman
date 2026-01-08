import Image from "next/image";

export default function Memes() {
  const memes = [
    {
      title: "Be Like Bill",
      image: "/Screenshot 2026-01-08 090316.png",
      views: "870 million",
      link: "https://www.thenewdaily.com.au/news/good-news/2016/01/26/stick-figure-called-bill-taking-internet-storm"
    },
    {
      title: "Coming Soon",
      image: null,
      views: "TBA",
      link: "#"
    },
    {
      title: "Coming Soon",
      image: null,
      views: "TBA",
      link: "#"
    },
    {
      title: "Coming Soon",
      image: null,
      views: "TBA",
      link: "#"
    },
    {
      title: "Coming Soon",
      image: null,
      views: "TBA",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {memes.map((meme, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-square relative bg-gray-100 flex items-center justify-center">
                {meme.image ? (
                  <Image
                    src={meme.image}
                    alt={meme.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span className="text-gray-400 text-xs">Coming Soon</span>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-xs font-bold text-gray-900 mb-1">{meme.title}</h3>
                <p className="text-[10px] text-gray-600 mb-2">{meme.views} views</p>
                {meme.link !== "#" ? (
                  <a 
                    href={meme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-blue-600 hover:underline break-all line-clamp-2"
                  >
                    {meme.link}
                  </a>
                ) : (
                  <p className="text-[10px] text-gray-400">Link TBA</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
