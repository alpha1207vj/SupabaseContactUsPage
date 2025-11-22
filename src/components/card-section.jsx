import { FaGithub, FaDiscord } from "react-icons/fa";
import { MessageSquareMore, ArrowUpRight } from 'lucide-react';
import React from 'react';
import { ImConfused2 } from "react-icons/im";

const cards = [
  {
    id: 1,
    title: "Issues",
    paragraphs: [
      {
        paragraph1: "Found a bug? We'd love to hear about it in our GitHub issues.",
        paragraph2: "Response time for support tickets will vary depending on plan type and severity of the issue.",
        isRendered: false
      }
    ],
    buttons: [
      { label1: "Open Github Issue", icon1: FaGithub, label2: "Join Discord", icon2: FaDiscord, isRendered: false },
    ],
    mdquery: true,
    xlquery: true,
    backgroundcolorB: false,
  },
  {
    id: 2,
    title: "Features requests",
    paragraphs: [
      {
        paragraph1: "Want to suggest a new feature? Share it with us and the community.",
        paragraph2: "Response time for support tickets will vary depending on plan type and severity of the issue.",
        isRendered: false
      }
    ],
    buttons: [
      { label1: "Request Issue", icon1: FaGithub, label2: "Join Discord", icon2: FaDiscord, isRendered: false },
    ],
    mdquery: true,
    xlquery: true,
    backgroundcolorB: false,
  },
  {
    id: 3,
    title: "Ask the Community",
    paragraphs: [
      {
        paragraph1: "Join our GitHub discussions or our Discord server to browse for help and best practices.",
        paragraph2: "Response time for support tickets will vary depending on plan type and severity of the issue.",
        isRendered: false
      }
    ],
    buttons: [
      { label1: "Add a question", icon1: MessageSquareMore, label2: "Join Discord", icon2: FaDiscord, isRendered: true },
    ],
    mdquery: false,
    xlquery: true,
    backgroundcolorB: false
  },
  {
    id: 4,
    title: "Can't find what you're looking for?",
    paragraphs: [
      {
        paragraph1: "The Supabase Support Team is ready to help.",
        paragraph2: "Response time for support tickets will vary depending on plan type and severity of the issue.",
        isRendered: true
      }
    ],
    buttons: [
      { label1: "Contact Enterprise Sales", icon1: MessageSquareMore, label2: "Join Discord", icon2: ArrowUpRight, isRendered: true },
    ],
    mdquery: false,
    xlquery: false,
    backgroundcolorB: true,
  }
];

function Cardsection() {
  return (
    <section className='px-2 py-12 md:py-20 bg-card-section lg:px-12'>
      <div className='flex flex-col'>
        <div className={`grid grid-cols-[repeat(auto-fit,minmax(150px))] md:grid-cols-2 gap-6 px-4 xl:grid-cols-3`}>
          {cards.map((supportCard) => {
            // Descriptive variable names
            const cardBackgroundClass = supportCard.backgroundcolorB ? "bg-card-typeB" : "bg-card-typeA";
            const mdColumnClass = supportCard.mdquery ? "md:col-span-1" : "md:col-span-2";
            const xlLayoutClass = supportCard.xlquery ? "xl:col-span-1 xl:h-56" : "xl:col-span-3 xl:flex-row xl:gap-[250px] xl:px-10 xl:h-48";
            const xlGapClass = supportCard.id !== 4 ? "xl:gap-14" : "xl:gap-6";
            const titleSizeClass = supportCard.id !== 4 ? "" : "xl:text-2xl xl:font-normal";

            return (
              <div key={supportCard.id} className={`flex flex-col gap-4 px-4 py-6 rounded-lg ${mdColumnClass} ${xlLayoutClass} ${cardBackgroundClass} h-46 border border-card-border-color`}>
                <div>
                  <h2 className={`selection:bg-selection-color selection:text-selection-text font-bold xl:w-[405px] text-card-title ${titleSizeClass}`}>
                    {supportCard.title}
                  </h2>
                </div>
                <div className={`flex flex-col gap-4 xl:gap-14 ${xlGapClass}`}>
                  <div className="flex flex-col">
                    {supportCard.paragraphs.map((cardParagraph, paragraphIndex) => (
                      <React.Fragment key={paragraphIndex}>
                        <p className="selection:bg-selection-color selection:text-selection-text text-[15px] text-card-paragraph1">
                          {cardParagraph.paragraph1}
                        </p>
                        {cardParagraph.isRendered && (
                          <p className="text-[13px] text-card-paragraph2 selection:bg-selection-color selection:text-selection-text">
                            {cardParagraph.paragraph2}
                          </p>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {supportCard.buttons.map((cardButton, buttonIndex) => {
                      const SecondButtonIcon = cardButton.icon2;
                      return (
                        <React.Fragment key={buttonIndex}>
                          <button className="select-none flex items-center gap-2 py-[5px] rounded-lg px-[5px] border border-buttonA-border bg-buttonA-bg duration-200 ease-out lg:hover:border-buttonA-hover-border">
                            {supportCard.id !== 4
                              ? <>
                                  <span className="text-sm font-semibold text-card-title">{cardButton.label1}</span>
                                  <cardButton.icon1 size={20} className="text-buttonA-icon" />
                                </>
                              : <span className="text-xs font-normal text-card-title">{cardButton.label1}</span>
                            }
                          </button>
                          {cardButton.isRendered && (
                            supportCard.id !== 4
                              ? <button className="select-none flex items-center gap-2 py-[5px] rounded-lg px-[5px] bg-card-title">
                                  <span className="text-sm font-semibold text-buttonB-text">{cardButton.label2}</span>
                                  <SecondButtonIcon size={20} className="text-buttonB-text" />
                                </button>
                              : <button className="select-none flex items-center gap-2 py-[5px] rounded-lg px-[10px] duration-200 ease-out lg:hover:bg-buttonA-bg">
                                  <span className="text-[11px] font-semibold text-card-title">Open ticket</span>
                                  <cardButton.icon2 size={15} className="text-card-title" />
                                </button>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Cardsection;
