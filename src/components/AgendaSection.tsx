import { useState } from "react";
import congressPanelImage from "@/assets/congress-panel.png";
import dcDefensePanelImage from "@/assets/dc-defense-panel.png";
import cyberAiPanelImage from "@/assets/cyber-ai-panel.png";
import aiChinaPanelImage from "@/assets/ai-china-panel.png";
import warfarePanelImage from "@/assets/warfare-panel.png";
import nationalInterestPanelImage from "@/assets/national-interest-panel.png";
import nextGenTalentPanelImage from "@/assets/next-gen-talent-panel.png";
import closingKeynotePanelImage from "@/assets/closing-keynote-panel.png";

const AgendaSection = () => {
  const [congressOpen, setCongressOpen] = useState(false);
  const [dcDefenseOpen, setDcDefenseOpen] = useState(false);
  const [cyberAiOpen, setCyberAiOpen] = useState(false);
  const [aiChinaOpen, setAiChinaOpen] = useState(false);
  const [warfareOpen, setWarfareOpen] = useState(false);
  const [nationalInterestOpen, setNationalInterestOpen] = useState(false);
  const [nextGenTalentOpen, setNextGenTalentOpen] = useState(false);
  const [closingKeynoteOpen, setClosingKeynoteOpen] = useState(false);

  const dayOneEvents = [{
    time: "1400 - 1600",
    title: "National Security Career Fair"
  }, {
    time: "16:30 - 18:30",
    title: "National Security Happy Hour, Sponsored by Shield Capital"
  }];

  const dayTwoEvents = [{
    time: "8:15am – 8:55am",
    title: "Attendee Check-In & Breakfast"
  }, {
    time: "8:55am – 9:00am",
    title: "Opening Remarks"
  }, {
    time: "9:00am – 9:25am",
    title: "Congress, Innovation, and America's National Security Future",
    expandable: true
  }, {
    time: "9:30am – 9:55am",
    title: "How DC Shapes Defense Innovation",
    expandable: "dcDefense"
  }, {
    time: "10:05am – 10:35am",
    title: "Cyber & AI at Scale",
    expandable: "cyberAi"
  }, {
    time: "10:55am – 11:25am",
    title: "AI & Strategic Competition with China",
    expandable: "aiChina"
  }, {
    time: "11:35am – 12:05pm",
    title: "Evolution of Warfare in the 21st Century",
    expandable: "warfare"
  }, {
    time: "12:05pm – 12:50pm",
    title: "Lunch"
  }, {
    time: "1:00pm – 1:30pm",
    title: "Building in the National Interest",
    expandable: "nationalInterest"
  }, {
    time: "1:40pm – 2:10pm",
    title: "Building the Next Generation of National Security Talent",
    expandable: "nextGenTalent"
  }, {
    time: "2:30pm – 2:55pm",
    title: "Closing Keynote, the Honorable Mike Dodd, Assistant Secretary of War for Critical Technologies",
    expandable: "closingKeynote"
  }, {
    time: "2:55pm – 3:00pm",
    title: "Closing Remarks"
  }, {
    time: "3:00pm – 4:00pm",
    title: "Closing Reception"
  }];

  return <section className="bg-muted py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">AGENDA</h2>

        {/* Day 1 */}
        <div className="mb-12">
          <h3 className="font-sans font-semibold text-foreground underline mb-3">April 16th, 2026</h3>
          <p className="text-muted-foreground italic mb-6">Career Fair</p>
          <div className="space-y-4">
            {dayOneEvents.map((event, index) => <p key={index} className="text-foreground">
                {event.time}: {event.title}
              </p>)}
            <a href="https://luma.com/z37mxg60" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-primary font-semibold underline hover:text-primary/80 transition-colors">
              Register for Career Fair
            </a>
          </div>
        </div>

        {/* Day 2 */}
        <div>
          <h3 className="font-sans font-semibold text-foreground underline mb-3">
            April 17th, 2026
          </h3>
          <p className="text-muted-foreground italic mb-6">
            Conference: 2115 Wisconsin Ave NW, Washington, DC 20007
          </p>
          <div className="space-y-4">
            {dayTwoEvents.map((event, index) => {
              if (event.expandable === true) {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setCongressOpen(!congressOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{congressOpen ? "▲" : "▼"}</span>
                    </p>
                    {congressOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={congressPanelImage}
                          alt="Fireside Chat: Congress, Innovation, and America's National Security Future"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Representative Adam Smith (D-WA) Ranking Member, House Armed Services Committee in conversation with Winn Howard, Georgetown MSFS/MBA '26
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "dcDefense") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setDcDefenseOpen(!dcDefenseOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{dcDefenseOpen ? "▲" : "▼"}</span>
                    </p>
                    {dcDefenseOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={dcDefensePanelImage}
                          alt="Capital as a Capability: How DC Shapes Defense Innovation"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Gina Sims, Director of the newly reauthorized SBIR program, Matt Cronin (a16z), Christine Kueng (J2 Ventures), Hon. Veronica Daigle (RedCell Partners), in conversation with moderator Margo Spiritus (Georgetown MA-IBP '25 &amp; Georgetown EIR).
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "cyberAi") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setCyberAiOpen(!cyberAiOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{cyberAiOpen ? "▲" : "▼"}</span>
                    </p>
                    {cyberAiOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={cyberAiPanelImage}
                          alt="Seeing First, Deciding Faster: Cyber, and AI at Scale"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Kemba Walden, President of the Paladin Global Institute and former Interim National Cyber Director, Hon. Dr Michael Sulmeyer, Georgetown Professor of the Practice, and Deputy Assistant Secretary of Defense for Cyber, and Ross Nodurft, Executive Director Alliance for Digital Innovation, for a conversation moderated by Sam Koralnik (Georgetown MBA '26)
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "aiChina") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setAiChinaOpen(!aiChinaOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{aiChinaOpen ? "▲" : "▼"}</span>
                    </p>
                    {aiChinaOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={aiChinaPanelImage}
                          alt="AI and Strategic Competition: The U.S.-China Technology Race"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Josh Marcuse (Google), Kristine Lee (Anthropic), Molly Montgomery (Meta), and Aaron Brown (Lumbra AI), for a conversation moderated by Shannon Vaughn (Georgetown MA-IBP '25)
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "warfare") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setWarfareOpen(!warfareOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{warfareOpen ? "▲" : "▼"}</span>
                    </p>
                    {warfareOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={warfarePanelImage}
                          alt="Evolution of Warfare in the 21st Century"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Carmella Teeter, Director of Capability Development and Innovation, Office of the Assistant Secretary of War for Special Operations and Low-Intensity Conflict, Brian Carbaugh, CEO of Andesite, former Director of the CIA Special Activities Center, Gulsanna Mamediieva, Georgetown McCourt Fellow and former Director of Ukrainian Digital Transformation, and Dan Madden, Principal of the National Security Practice at Squadra Ventures for a conversation moderated by Elisha Clark (Georgetown MS DSPP '26)
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "nextGenTalent") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setNextGenTalentOpen(!nextGenTalentOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{nextGenTalentOpen ? "▲" : "▼"}</span>
                    </p>
                    {nextGenTalentOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={nextGenTalentPanelImage}
                          alt="Fireside Chat: Building the Next Generation of National Security Talent"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Arun Gupta, CEO of NobleReach and Merritt Ogle, CSO of the Silicon Valley Defense Group in a conversation moderated by Sam Koralnik (Georgetown MBA '26)
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "nationalInterest") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setNationalInterestOpen(!nationalInterestOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{nationalInterestOpen ? "▲" : "▼"}</span>
                    </p>
                    {nationalInterestOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={nationalInterestPanelImage}
                          alt="Building in the National Interest"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          David Rothzeid, Principal, Shield Capital, Laura Shen, EVP of Growth, Code Metal, David Tuttle, CEO of Rune, Alex Jovovic, deputy director at the Center for the Industrial Base and a senior fellow in the Defense and Security Department at the CSIS, for a conversation moderated by Kelly S. Kim (Georgetown Law '28)
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              if (event.expandable === "closingKeynote") {
                return (
                  <div key={index}>
                    <p
                      className="text-foreground cursor-pointer hover:text-primary transition-colors"
                      onClick={() => setClosingKeynoteOpen(!closingKeynoteOpen)}
                    >
                      {event.time}: {event.title} <span className="text-sm ml-1">{closingKeynoteOpen ? "▲" : "▼"}</span>
                    </p>
                    {closingKeynoteOpen && (
                      <div className="mt-4 ml-4 max-w-2xl">
                        <img
                          src={closingKeynotePanelImage}
                          alt="Closing Keynote: Hon. Mike Dodd"
                          className="w-full h-auto rounded"
                        />
                        <p className="text-muted-foreground mt-3 text-sm italic">
                          Closing Keynote provided by the Honorable Mike Dodd, Assistant Secretary of War for Critical Technologies
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              return <p key={index} className="text-foreground">
                {event.time}: {event.title}
              </p>;
            })}
          </div>
        </div>
      </div>
    </section>;
};
export default AgendaSection;
