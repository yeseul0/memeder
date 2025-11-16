//주제 상세 페이지
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function TopicDetailPage() {
  const router = useRouter();

  // 임시 데이터 (나중에 백엔드에서 받아올 거야)
  const topic = {
    id: 1,
    title: '가나디',
    participants: 234,
    images: [
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMQEhUTEhAWEhAVEhsZFRcQFxgXGBoSFRIYGhoZFhUaHyglGh4qGxcXITEiJyktLi4uGB83ODMtNygtMCsBCgoKBQUFDgUFDisZExkrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAOUA3AMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABgcBBAUDAgj/xABKEAABAwIEBAIFBwcHDQAAAAABAAIDBBEFEiExBgcTQVFhIjJxgZEUI0JScqGxFTM1YnOzwSQ0U4KSk9EWFyVUVnSDo8LS4fDx/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ALxREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBEWCgyiivA2ITTmt6shf06+RkdwBljaG2aB4b7rQxTi35Li/QqKlkNF8gElpcjW9brOF851vYbX7IJyi5+CY3T1sfVppRLFmLczQQMzdxqAugg166uigYZJpWRRjd8rgxov4udoubjvEkNLRyVlxLDGzMOkQ4OJIa0BwuNSQL9lGOcFJnipXvhkmpIqsPqWQguJiyOFyz6TQd/aorQ0Mc2F40KWJ0dC52emhdfOCyJj3Oyk3DXOAIB7exBdEb7gHxF/iufieP09PDJNJK3pwi8mQ5yBcD1W67kKqcWpK78j/lCPFaibNSMJiYAxrWPyiR3ondrc+1tRftro8N4HRzvrPyYwy08eDuie52fNJVTEu1BGhAadtNvBBekMoe0OabtcAQR3BFwV9qneW1RjdXT00kVXSiijtE5srHmXLEcpzDLq61vpBWya1gkERd86WZrAH1QbX8tUGyi0KfE2vmkhDX54g0uLmkMObbK4+t7lvoCIiAiIgIiICIiAiIgIiICIiAsFZRBWg5dVnVqMuLyU9NPUPlMdMyziJB9KS4IOw7iwWDyvYaukMxNZSxU0jJTVOLnueZC6PS/wCufha2qsxEGrhmGxU0YigibFE3ZsYsBc3Oi2kRBghVjXw4nR1ta2kw1tXT1j2vzyyNa0Ew5HNcL6i4OnhbxVnogjfAtJVx0jY62OGNzRkjip7lrIWjK1rnFzsxsN/DfVdmgw2GnDmwwsia5xc4RNDQXnckAalbaIORw5w/DQNkZAC2OSZ0paTezngXA8tNuy6uQXvbXx8l9IgxZZREBERAREQEREBERAREQEREBEWCg5XEfEVNh8XVqphEzZt9XOda9mNGrj7FCG8zKqo1oMEqZ4uz5j0gW+LdCPvX3h9E3E8bqpZ29SHDwyKBjtWCVzSXuLTuf8B4KyA0DyHkgrOTmZWU2tbgVTFHvnhPUAbbUk5QBuNyFLuFuMqPEmk004e4esxwLXt9rD28xcLv2VfcweA2StNZQxmDE4fTjdTgNMhbu1zdiSLi+/Y3GiCScXcVQYbF1JiXPccsUUeskjzs1jf49lE46LHsR9N9VHhULtoomdSYN0tncdj7CPYt3gLhuV5biOJXfiMjbsa8ECCI7MZGfVdbU9xe3ip5ZBW3+QeLf7RTXvr837e2f2L2HDuPQ26WMxTgD1aqBrR2+k1pJ791YiIK6jxriCD8/hlPVC2ppJcjvaQ9xv7AButpnMlkX88oKujANi58eeMEfrN1Omu1lOrJlQc3Bcfpq1nUpp2SsG5adQf1mnVvvC5VZzEwuGTpvr4s97HKS8A3tq5oIHvK5nHfAzqzIKTpUpe+1VKwZZHQFti0Btg7zv4b7hbWG8scLhiEfyJkthYvnGd58y7t7rIJNh2Jw1Lc8EzJmfWicHD7ltAqtcU5Tsjf18KqZMPqR2a5zona3s4XuB5ajyXjhfMWpoZW0uN0/RedGVUQvE/zNtB7Rt3DUFooviKQOAc1wc0i4LTcEHYgjcL7QEREBERAREQEREBERAWCsogrXgmtbTYxidJLZks8zZoc1hnYWnRvjbf4qygorxxwPBijWuc50NVH+ani0e07gHxbftcHwIUYik4loh0hFTYiwerK5wY8i/0ruZrbyPtKC0UUC5f8VV9bU1MFZTRQ/Jw0OMJJtM4+oXZnNPo+B0U9ugIvKpqWRNLpHtYwbueQ0AeZOy9GuB1BuDsR4IMoiICIVjMNu6DKIuXxBxBTUEfVqpmxM1tm3cQL2a0auNuwQdRRrmJLTMw+odWNa+ERn0XbmT6AZ4OzWsQooebvXdkoMLqqpxuGucMjCexuM1h7bWXthPCdbiNQ2qxktDIn3gpItY2u7OeQTc7b392yCRcs6GSnwyljmuJBCCQdwHEkN9wIUoWAFlAREQEREBERAREQEREBERAWnjFYKeCWY7RxOf8A2Gk/wW4otzRkLcJrCDY9AjTzIB+4oNHk/RFmGxyu/O1L3zyHfM6V5IJ/qgLq8a4nLDE2OBzI56h/SZJM9rGRkscS839YgA2aNSbea2ODIgygpGjYU0f7sFaHMPhBuLUvRMnTka8PjcRmAeARZze4IJCD87cVYdUxVTqWSp+UyOc1ocyVz2PL3WaTc6G9iR2X6qoKfpRsjvfIxrb/AGWgfwVXcKcqpYnQisfT9CCXqtZSNIdJMD6JmlcASB4BWygIiIPKqeWscRuGkj2gFfl/h+HFJZIq6KZ7ZKifpNnkma3NJfM4Frj6TBZxIsR6J0X6kIuqvxPlXKaiKSmxExwQSF8MM8fVbEXPLnNYMwBbqdCNB3QdzlrxVPXMniqmxipppQx7oPzbwRo4een/AM2XI5vxME+FzSMDomVwY8OF25ZLbj+qp1g2CxUof0m2dLJ1JXfWkIAvbsLAWA0CinO2jMmFSvA9KGSOVvlleAT8HFBO42ACwFgNgNB8Fmy08GqxPTwyjaSJjv7TAVuoCIiAiIgIiICIiAiIgIiICIiAojzaJ/JFZb+i19mdt1LlEebQ/wBEVml/mv8Arag7PCo/kVL/ALtH+7auquVwr/MqbW/8mj/dtXVQEREBERAREQFx+MKH5RQ1MVrl9O8D25DbbzsuwviUXBHkfwQRLlJVdTCaQ3uWx5DfSxY4i3wspgq/5I3GHFpFslXM3T9pf8SrAQEREBERAREQEREBERAREQEREBRXmmL4TW/sD9xClS43GVOZaCqYN3U0gHt6ZQY4KkDqCkINwaaPf9mF2lEeVFX1sJpHWtaLJ/duLf4KXICIiAi85p2sF3uDRcC7iALnYXPdfbXX2QZREQF8ybH2L6XO4hqxDSzyk2EcD3E/ZYSgiPJP9HF1rZqqY/8AMP8Agp+ofyjpTFhNICbl0Zf/AHj3OH3EKYICIiAiIgIiICIiAiIgIiICIiAvOeMOaWnZwIPsIsk0zWC7nBrRuXEAWHiSuZU8T0UbS99bTtaNyZWfwKCHck5THBU0b9H0lY9gBNzkcbg69r3VkKi+IOLKajrziWG1MczZbMrKZ2aNz7HR8bXgX23F7ewq0uFuM6PEWAwTN6lvSieQ2Rp82HUjzGiCRLBcNr6rKi/GvCz67pSQVT6Wrp3F0MjNW3cAHB7O4IA/8jRA484QjxWJsc08kMcbi/5rLYkNIBfmBuACfivXl/FSsoIW0czpqZocGyPvdxDyHE3A+lceFgLKNzcP45VNMFViFPFTu0e6kjPVcy2oBIs2/wD74LVj5f4lQgx4Xi/SpiSWxVLGuyknZrsrhbUnQDzugtG6LicJYdU08GSrqjVTl7nOkIAADjo1oAGg/ie1gO2gKD83q0toDTs1mrJWU8Y73kcM2n2QfipNiuO01K0vqKiKFoF/nHgE28BufYFT2I8bifEY8QkoqqbDaYObSmKIlrpHaGVxdYb6AX0sPYgunCqMQQxwt9WONrB20a0Db3LaVaN5z0Y0fSVkZ8HxNvbx0cutwzzOoa+YQM6kUzvUbUMy5rdmkEi/l5IJqiIgIiICIiAiIgIiICIiAsFZQoKqqcCix3FaxlUXmlomsijja8t+dcC577D4e4Lv4bypwuB4kbS53DYTPfI325XGx965HFmE1eGVzsUoITURytArKdvrEN+mwDW9h52N/FdfA+aeGVTbmpFNJ9KOq+bLSNxmPon3FBu1nLzDJnOe+hizuNyW3bqe/okWXIr+TuFyD0IpIH7h8Mr7gjawcSPuUxwnGqerBNNURzhps4wva+xPY2Oi30FXnlZVx6U+P1cTAbgOL3a9/VkaD8F9N4LxxujeILgHTPECbeZN/wASrORBWLsG4lisI8SpZx3MrA0390ZuvPr8UsuOlRS+DrgW9npN+8K0liyCro8O4nqBaSspaRpt+ba1zhbuPRO9vrdykfKyqnIdW43VSu1JbC5zWgn6t3EAbaBoVpWRBAMO5P4XC4PdC+dw/wBYkLgfa0WB94U7ghaxoaxoaxos1rQAAB2AGy9Fr4hWNgifK++SNhe7KLnK0XNh3OiDYUK5sYG2ooJJgclTStM0Mg0c10fpEX8CAfuXD/z20rh81Q1sjiNAI47H3tefwXhV4ji+OsdBHQjD6GWzZJaknqmO/pBjbDUj9W3mgsPhWudUUdPM/wBeSBjnW+sWi66q16ClbDGyJgsyNjWN+y0WH4LYQEREBERAREQEREBERAREQYIXGxXhOhq3Z6ijhlf9Z7Bm08XbkeRXaRBVnDtE3C+IJaWICOlq6USRsbbKJGHYD3P+KtNVjxXb/KTDL79CS3tyy6firOCAiIgIiICIiAuRxef5DVXNh8mk/dlddcXjZt8PqwBcmll0/wCGUHM5Vfomj/YdvtFSxRTlX+iaL9gN/tFSxAREQEREBERAREQEREBERAREQEREFW8dQZcfwmX64ez+yHf9/wBytEKsueEJiipK1ujqWraTb6jyL/e0fFWTSzCRjXjZzQ4exwug9UREBERAREQFw+OSfydWW3+SS2v+ycu4orzPxNtNhlU57S4OiMQDd803oA+y7ggxyr/RNFf+gHwzGyla4nBWHmmoKWE+synYD29LKCfvK7aAiIgIiICIiAiIgIiICIiAiIgIotzKx2WgoJJ4LdXMxrS4XDc7wC4jvYKMswziSMZ48RpakOAIbJGGgA63BDB+KCU8yME+XYdUQj18mdn24/SA99re9anKfHG1mGwHNeSJgilB3D4xbUeYsfeuTTxcSyei+ShhH12tc869w1RLEuGq7h+RuJR1AqXOeTVsjZ02ljjcnIDqLk629EkHa6C9EXI4Y4igxGBs8Dw5pHpN+kx9tWPHYhda6DKIiAiJdAVdcz4vldVhuHkuEU9Q6SUN7xwNDsrh4EndS7iXiKnw+F01RKGNAOVtxme4D1WN7kqK8C4XU1dQcWrvRe+MtpILaQ07ze5/XI376nyACwGiyygRAREQEREBERAREQEREBERAREQcrinBW19LNTPNhLGQD4O3a73EAqu8L5gVGGx/I67D6iSqhAZE+Bpcydo0a7MdtPC+3jorZWCEFa0HOCndFC58L3Sua51QymBkFOxrrZpCQN9NPNc/iDqcR1Ef5PldBTUzH3qXMe3NJLla6NjTY/m76kd1aVPQxx5skTGZiS7I1rbk7k2Gq9YIGsGVjQ1o7NAA+AQVtiXKnpydbDK6WgmNrtZfpOIH1WkWB3sbjfRe3B/EOIxYgMMxHpSP6BlZNHoXtabC4FgSdewIy991Y6rTjF3Qx/C5thLHJC4nbvlHxegsLEq5lPFJNIbRxRue8jU5WNJOnsC1eG8cir6dlTDmEUl8vUGV3ovLTca9wVxuaGKxU2GVPUdYzQvhjb9J8srC1rWjvvc+QK43I2ta7DGx5vnIZpGvaTq27y8XHYWd+KD5x7mVUQVc9NT4RLWCnc1r3wucdXsDhdjInW0J79lrP4px+p0p8GZTB2z6mS+UeYJbr7vcVu8tniorsWrIzeCSqZEw9nGnjyuc09wcwI8rKw0FeYFy4zzfLMVnNdW3BaNoY7bNYzvY+QGm19TYQWUQEREBERAREQEREBERAREQEREBERAREQEREBQ/mbwxHX0hJeY5qe8sMjRctc0XItcaGw77gHsiIIvy84cfiD2YjiFW+slhcWwse0NYwtNs2UaE6X23A3surxFyko6ud07JJqWSQnq/JyMr8xJcS0jQm+uttNlhEEz4fwaGhgZTwNyRRg2G5uSSST3JJK6KIgIiICIiAiIgIiICIiAiIg//9k=",
      "data:image/png;base64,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",
      "data:image/jpeg;base64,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",
    ]
  };

  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [voted, setVoted] = useState(false);

  const handleVote = (voteType: "yes" | "no") => {
    console.log(`${voteType} 투표!`);
    setVoted(true);

    // 다음 사진으로 이동 (투표 후)
    setTimeout(() => {
      if (currentPhotoIndex < topic.images.length - 1) {
        setCurrentPhotoIndex(prev => prev + 1);
        setVoted(false);
      } else {
        alert("모든 사진 투표 완료!");
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* 상단 바 */}
      <header className="bg-purple-main border-b-2 border-yellow-coin p-4 relative z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => router.back()} className="text-pixel-shadow text-pink-accent hover:text-yellow-coin font-pixel text-sm"
          >
            ← BACK
          </button>

          <div className="text-center">
            <h1 className="font-pixel-kr text-pixel-shadow text-yellow-coin text-xl">
              {topic.title}
            </h1>
            <p className="text-pixel-shadow font-pixel text-white text-xs mt-1">
              🔥 {topic.participants} VOTED 🔥
            </p>
          </div>

          <div className="text-pink-accent font-pixel text-pixel-shadow text-sm">
            {currentPhotoIndex + 1}/{topic.images.length}
          </div>
        </div>
      </header>

      {/* 메인 무대 영역 */}
      <main className="relative py-12 flex items-center justify-center">
        {/* 상단 반달 커튼 5개 - 화면 전체 꽉 채우기 */}
        <div className="absolute right-[18%] top-0 z-20">
          <Image
            src="/images/top-curtain.png"
            alt="Top Curtain 4"
            width={450}
            height={225}
            unoptimized
            className="w-[450px] h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        <div className="absolute right-0 top-0 z-20">
          <Image
            src="/images/top-curtain.png"
            alt="Top Curtain 5"
            width={450}
            height={225}
            unoptimized
            className="w-[450px] h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        <div className="absolute left-[18%] top-0 z-20">
          <Image
            src="/images/top-curtain.png"
            alt="Top Curtain 2"
            width={450}
            height={225}
            unoptimized
            className="w-[450px] h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 top-0 z-20">
          <Image
            src="/images/top-curtain.png"
            alt="Top Curtain 3"
            width={450}
            height={225}
            unoptimized
            className="w-[450px] h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        <div className="absolute left-0 top-0 z-20">
          <Image
            src="/images/top-curtain.png"
            alt="Top Curtain 1"
            width={450}
            height={225}
            unoptimized
            className="w-[450px] h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        {/* 왼쪽 커튼 */}
        <div className="absolute left-0 top-0 h-[90vh] z-10">
          <Image
            src="/images/curtain.png"
            alt="Left Curtain"
            width={180}
            height={500}
            unoptimized
            className="h-full w-auto object-cover scale-x-[-1]"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* 오른쪽 커튼 */}
        <div className="absolute right-0 top-0 h-[90vh] z-10">
          <Image
            src="/images/curtain.png"
            alt="Right Curtain"
            width={180}
            height={800}
            unoptimized
            className="h-full w-auto object-cover"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>


        {/* 무대 조명 (뒤쪽 배경) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[-150px] z-25 w-[850px]">
          <Image
            src="/images/stageLight.png"
            alt="Stage Light"
            width={900}
            height={600}
            unoptimized
            className="w-full h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* 무대 바닥 (사진 아래) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[-450%] z-5 w-[1500px]">
          <Image
            src="/images/stage-floor.png"
            alt="Stage Floor"
            width={1000}
            height={10}
            unoptimized
            className="w-full h-auto"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        
        {/* 무대 중앙 */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[150%] z-30 flex items-center gap-6">
            {/* NO 버튼 (왼쪽) */}
            <button
              onClick={() => handleVote("no")}
              disabled={voted}
              className="bg-purple-main hover:bg-pink-accent text-white font-pixel text-pixel-shadow
        text-sm px-4 py-2 rounded-lg border-3 border-pink-accent
        hover:border-yellow-coin
        transition-all hover:scale-110 disabled:opacity-50
        disabled:cursor-not-allowed
        shadow-lg hover:shadow-pink-accent/50">
              👎 NO
            </button>

            {/* 사진 프레임 */}
            <div className="bg-purple-main p-3 rounded-lg border-4 border-yellow-coin shadow-2xl shadow-yellow-coin/50 scale-70">
              <div className="aspect-square bg-purple-dark rounded-lg overflow-hidden w-[400px]">
                <img 
                  src={topic.images[currentPhotoIndex]}
                  alt={`Photo ${currentPhotoIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* YES 버튼 (오른쪽) */}
            <button
              onClick={() => handleVote("yes")}
              disabled={voted}
              className="bg-purple-main hover:bg-yellow-coin hover:text-purple-dark
        text-white font-pixel text-pixel-shadow text-sm px-4 py-2 rounded-lg border-3
        border-yellow-coin
        hover:border-pink-accent transition-all hover:scale-110 disabled:opacity-50
        disabled:cursor-not-allowed shadow-lg hover:shadow-yellow-coin/50">
              👍 YES
            </button>


        </div>
      </main>

      {/* 하단 관중석 - 개미들 */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t 
      from-purple-dark via-purple-main/50 to-transparent p-6 pointer-events-none 
      z-40">
        <div className="flex justify-center items-end gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ].map((num, index) => (
            <Image
              key={index}
              src={`/images/ants/ants${num}.png`}
              alt={`Ant ${num}`}
              width={50}
              height={50}
              unoptimized
              className="w-auto h-35"
              style={{ imageRendering: 'pixelated' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
